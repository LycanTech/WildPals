import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

// Starts OpenTelemetry tracing. Must be imported before Fastify so the
// auto-instrumentation can patch HTTP/Fastify as those modules load.
// Exports spans to Tempo (monitoring namespace) over OTLP/HTTP.
const sdk = new NodeSDK({
  serviceName: 'wildpals-api',
  traceExporter: new OTLPTraceExporter({
    url: 'http://kenjiwildpals-tempo.monitoring.svc.cluster.local:4318/v1/traces',
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
