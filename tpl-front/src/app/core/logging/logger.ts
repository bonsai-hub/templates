/**
 * Logger structuré du micro-frontend : une entrée JSON par appel, écrite sur la console.
 * Même forme que les logs des services (niveau, contexte, message, données), pour qu'ils
 * se lisent de la même façon dans le navigateur et côté serveur.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  readonly timestamp: string;
  readonly level: LogLevel;
  readonly context: string;
  readonly message: string;
  readonly data?: Readonly<Record<string, unknown>>;
}

export type LogSink = (entry: LogEntry) => void;

export interface LoggerOptions {
  /** Niveau minimal émis. Par défaut : `info`. */
  readonly minLevel?: LogLevel;
  /** Destination des entrées. Par défaut : la console. */
  readonly sink?: LogSink;
  /** Horloge injectable (tests). */
  readonly now?: () => Date;
}

const LEVEL_RANK: Readonly<Record<LogLevel, number>> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

export const consoleSink: LogSink = (entry) => {
  const line = JSON.stringify(entry);
  switch (entry.level) {
    case 'debug':
      console.debug(line);
      break;
    case 'info':
      console.info(line);
      break;
    case 'warn':
      console.warn(line);
      break;
    case 'error':
      console.error(line);
      break;
  }
};

export class Logger {
  private readonly minRank: number;
  private readonly sink: LogSink;
  private readonly now: () => Date;

  constructor(
    private readonly context: string,
    options: LoggerOptions = {},
  ) {
    this.minRank = LEVEL_RANK[options.minLevel ?? 'info'];
    this.sink = options.sink ?? consoleSink;
    this.now = options.now ?? (() => new Date());
  }

  debug(message: string, data?: Record<string, unknown>): void {
    this.log('debug', message, data);
  }

  info(message: string, data?: Record<string, unknown>): void {
    this.log('info', message, data);
  }

  warn(message: string, data?: Record<string, unknown>): void {
    this.log('warn', message, data);
  }

  error(message: string, data?: Record<string, unknown>): void {
    this.log('error', message, data);
  }

  private log(level: LogLevel, message: string, data?: Record<string, unknown>): void {
    if (LEVEL_RANK[level] < this.minRank) {
      return;
    }
    this.sink({
      timestamp: this.now().toISOString(),
      level,
      context: this.context,
      message,
      ...(data === undefined ? {} : { data }),
    });
  }
}

export function createLogger(context: string, options: LoggerOptions = {}): Logger {
  return new Logger(context, options);
}
