import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from '@opentelemetry/sdk-logs';
import { setOtelLoggerProvider } from './core/logging/otel-log-bridge.js';

/**
 * Initialise l'export OTLP des logs vers le collecteur (principes, section 7).
 *
 * Importé en premier dans `main.ts` : le fournisseur est en place avant les premiers logs.
 * Sans collecteur joignable, le service démarre quand même : les logs restent sur stdout.
 * Variables : TELEMETRY_ENABLED (false pour désactiver), OTEL_EXPORTER_OTLP_ENDPOINT.
 */
if (process.env.TELEMETRY_ENABLED !== 'false') {
  const endpoint =
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT ?? 'http://localhost:4318';

  const provider = new LoggerProvider({
    resource: resourceFromAttributes({
      'service.name': process.env.APP_NAME ?? '__NOM__',
      'deployment.environment.name': process.env.NODE_ENV ?? 'development',
    }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({ url: `${endpoint}/v1/logs` }),
      }),
    ],
  });
  setOtelLoggerProvider(provider);

  // Vide le tampon avant l'arrêt, pour ne pas perdre les dernières secondes avant un redéploiement.
  const flush = (): void => {
    void provider.forceFlush().catch(() => undefined);
  };
  process.once('SIGTERM', flush);
  process.once('SIGINT', flush);
  process.once('beforeExit', flush);
}
