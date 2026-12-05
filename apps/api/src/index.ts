import './tracing';
import Fastify from 'fastify';
import { randomUUID } from 'node:crypto';
import cors from '@fastify/cors';
import { z } from 'zod';
import { ANIMALS, type QuizQuestion } from '@wildpals/shared';
import { db } from './prisma/db';
import client from 'prom-client';

function buildQuiz(count: number): QuizQuestion[] {
  const shuffled = [...ANIMALS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((animal) => {
    const options = [...ANIMALS]
      .filter((a) => a.id !== animal.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2)
      .map((a) => a.name);
    options.push(animal.name);
    options.sort(() => Math.random() - 0.5);
    return { sound: animal.sound, options, answer: animal.name };
  });
}

async function main() {
  const app = Fastify({ logger: true, genReqId: () => randomUUID() });
  await app.register(cors);

  // Request ID: one UUID per request, returned so logs and traces line up.
  app.addHook('onRequest', async (request, reply) => {
    reply.header('x-request-id', request.id);
  });
  // Metrics: Prometheus client + request instrumentation.
  const register = new client.Registry();
  client.collectDefaultMetrics({ register });
  const httpRequests = new client.Counter({
    name: 'http_requests_total',
    help: 'Total HTTP requests',
    labelNames: ['method', 'route', 'status_code'],
    registers: [register],
  });
  const httpDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request duration in seconds',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
    registers: [register],
  });
  app.addHook('onRequest', async (request, reply) => {
    (request as any).metricsStart = process.hrtime();
  });
  app.addHook('onResponse', async (request, reply) => {
    const route = (request as any).routeOptions?.url ?? request.url;
    const labels = { method: request.method, route, status_code: String(reply.statusCode) };
    httpRequests.inc(labels);
    const start = (request as any).metricsStart;
    if (start) {
      const diff = process.hrtime(start);
      httpDuration.observe(labels, diff[0] + diff[1] / 1e9);
    }
  });
  app.get('/metrics', async (request, reply) => {
    reply.header('Content-Type', register.contentType);
    return register.metrics();
  });


  // Liveness: is the process up?
  app.get('/healthz', async () => ({ status: 'ok' }));

  // Readiness: is the API ready to serve traffic?
  // TODO Day 6: check the database here before returning ready.
  app.get('/readyz', async (request, reply) => {
    try {
      await db.orm.public.Animal.all();
      return { ready: true };
    } catch {
      reply.code(503);
      return { ready: false };
    }
  });

  app.get('/v1/animals', async () => ANIMALS);

  app.get('/v1/animals/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const animal = ANIMALS.find((a) => a.id === id);
    if (!animal) {
      return reply.code(404).send({ error: 'Animal not found' });
    }
    return animal;
  });

  app.get('/v1/quiz', async (request) => {
    const parsed = z
      .object({ count: z.coerce.number().int().min(1).max(6).default(5) })
      .safeParse(request.query);
    const count = parsed.success ? parsed.data.count : 5;
    return { questions: buildQuiz(count) };
  });

  await app.listen({ port: 3000, host: '0.0.0.0' });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

// Day 20: CI/CD smoke test — trivial change to prove the pipeline
