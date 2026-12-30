import { SeverityNumber } from '@opentelemetry/api-logs';
import {
  LoggerProvider,
  type LogRecordProcessor,
  type ReadableLogRecord,
} from '@opentelemetry/sdk-logs';
import { emitOtelLog, setOtelLoggerProvider } from './otel-log-bridge.js';

describe('emitOtelLog', () => {
  afterEach(() => {
    setOtelLoggerProvider(undefined);
  });

  it('émet un LogRecord avec le niveau, le corps et les attributs', () => {
    const records: ReadableLogRecord[] = [];
    const capture: LogRecordProcessor = {
      onEmit: (record) => {
        records.push(record);
      },
      forceFlush: () => Promise.resolve(),
      shutdown: () => Promise.resolve(),
    };
    setOtelLoggerProvider(new LoggerProvider({ processors: [capture] }));

    emitOtelLog('msrv-exemple', 'warn', 'attention', {
      context: 'Ctx',
      correlationId: 'req-1',
    });

    const [record] = records;
    expect(record?.body).toBe('attention');
    expect(record?.severityNumber).toBe(SeverityNumber.WARN);
    expect(record?.severityText).toBe('warn');
    expect(record?.attributes).toMatchObject({
      context: 'Ctx',
      correlationId: 'req-1',
    });
  });

  it('ne fait rien sans fournisseur', () => {
    expect(() => emitOtelLog('msrv-exemple', 'info', 'seul', {})).not.toThrow();
  });
});
