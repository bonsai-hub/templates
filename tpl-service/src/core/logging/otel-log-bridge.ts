import { SeverityNumber } from '@opentelemetry/api-logs';
import type { LoggerProvider } from '@opentelemetry/sdk-logs';

const SEVERITY: Record<string, SeverityNumber> = {
  verbose: SeverityNumber.TRACE,
  debug: SeverityNumber.DEBUG,
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
  fatal: SeverityNumber.FATAL,
};

let provider: LoggerProvider | undefined;

/** Fournisseur de logs de l'application, fixé par `instrumentation.ts`. Absent : les logs ne partent pas au collecteur. */
export function setOtelLoggerProvider(value: LoggerProvider | undefined): void {
  provider = value;
}

/**
 * Émet un log vers le fournisseur OpenTelemetry. Sans fournisseur (télémétrie désactivée
 * ou tests), ne fait rien : le service ne dépend pas de la présence du collecteur.
 */
export function emitOtelLog(
  scope: string,
  level: string,
  body: string,
  attributes: Record<string, string | number | boolean>,
): void {
  provider?.getLogger(scope).emit({
    severityNumber: SEVERITY[level] ?? SeverityNumber.INFO,
    severityText: level,
    body,
    attributes,
  });
}
