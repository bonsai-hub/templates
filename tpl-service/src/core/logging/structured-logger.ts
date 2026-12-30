import type { LogLevel, LoggerService } from '@nestjs/common';
import { getCorrelationId } from '../middlewares/correlation-id.storage.js';
import { emitOtelLog } from './otel-log-bridge.js';

/** Ordre de gravité, du moins grave au plus grave. */
const SEVERITY: Record<LogLevel, number> = {
  verbose: 0,
  debug: 1,
  log: 2,
  warn: 3,
  error: 4,
  fatal: 5,
};

export interface StructuredLoggerOptions {
  service: string;
  environment: string;
  level: LogLevel;
}

/**
 * Journal JSON, une ligne par événement, avec les champs communs de bonsai :
 * service, environnement, niveau, identifiant de corrélation (principes, section 7).
 *
 * Chaque ligne part sur stdout (ou stderr pour les erreurs) et est aussi émise en OTLP
 * si le fournisseur OpenTelemetry est en place. La pile d'appel n'est écrite que hors production.
 * Le logger ne traite aucune donnée : ce qui est passé en message doit déjà être sans secret ni donnée personnelle.
 */
export class StructuredLogger implements LoggerService {
  constructor(private readonly options: StructuredLoggerOptions) {}

  log(message: unknown, context?: string): void {
    this.write('log', message, context);
  }

  error(message: unknown, stack?: string, context?: string): void {
    this.write('error', message, context, stack);
  }

  warn(message: unknown, context?: string): void {
    this.write('warn', message, context);
  }

  debug(message: unknown, context?: string): void {
    this.write('debug', message, context);
  }

  verbose(message: unknown, context?: string): void {
    this.write('verbose', message, context);
  }

  fatal(message: unknown, context?: string): void {
    this.write('fatal', message, context);
  }

  private write(
    level: LogLevel,
    message: unknown,
    context?: string,
    stack?: string,
  ): void {
    if (SEVERITY[level] < SEVERITY[this.options.level]) return;

    // Nest appelle « log » le niveau information : on l'écrit sous son nom OTel.
    const outLevel = level === 'log' ? 'info' : level;
    const text = toText(message);
    const correlationId = getCorrelationId();
    const withStack = Boolean(stack) && this.options.environment !== 'production';

    const entry: Record<string, unknown> = {
      timestamp: new Date().toISOString(),
      level: outLevel,
      service: this.options.service,
      environment: this.options.environment,
      message: text,
    };
    if (context) entry.context = context;
    if (correlationId) entry.correlationId = correlationId;
    if (withStack) entry.stack = stack;

    const out =
      level === 'error' || level === 'fatal' ? process.stderr : process.stdout;
    out.write(`${JSON.stringify(entry)}\n`);

    emitOtelLog(this.options.service, outLevel, text, {
      environment: this.options.environment,
      ...(context ? { context } : {}),
      ...(correlationId ? { correlationId } : {}),
      ...(withStack && stack ? { stack } : {}),
    });
  }
}

function toText(message: unknown): string {
  if (typeof message === 'string') return message;
  try {
    return JSON.stringify(message) ?? String(message);
  } catch {
    return String(message);
  }
}
