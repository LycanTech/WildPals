import Fastify from 'fastify';
import cors from '@fastify/cors';
import { z } from 'zod';

type Animal = {
  id: string;
  name: string;
  emoji: string;
  sound: string;
  fact: string;
  habitat: string;
};

// Same starter animals as the mobile app (apps/mobile/src/data/animals.ts).
// Day 5 moves this into packages/shared so both apps use one source of truth.
const ANIMALS: Animal[] = [
  { id: 'lion', name: 'Lion', emoji: '🦁', sound: 'Roar!', fact: "A lion's roar can be heard from 5 miles away.", habitat: 'Savanna' },
  { id: 'elephant', name: 'Elephant', emoji: '🐘', sound: 'Trumpet!', fact: 'Elephants are the largest land animals on Earth.', habitat: 'Savanna & Forest' },
  { id: 'penguin', name: 'Penguin', emoji: '🐧', sound: 'Honk!', fact: "Penguins can't fly, but they swim like torpedoes.", habitat: 'Antarctica' },
  { id: 'panda', name: 'Panda', emoji: '🐼', sound: 'Bleat!', fact: 'Giant pandas spend 10 to 16 hours a day eating bamboo.', habitat: "China's mountain forests" },
  { id: 'fox', name: 'Fox', emoji: '🦊', sound: 'Yip!', fact: "Foxes use the Earth's magnetic field to hunt.", habitat: 'Forests & fields' },
  { id: 'dolphin', name: 'Dolphin', emoji: '🐬', sound: 'Click!', fact: 'Dolphins call each other by name with signature whistles.', habitat: 'Ocean' },
];

type QuizQuestion = {
  sound: string;
  options: string[];
  answer: string;
};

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
  const app = Fastify({ logger: true });
  await app.register(cors);

  // Liveness: is the process up?
  app.get('/healthz', async () => ({ status: 'ok' }));

  // Readiness: is the API ready to serve traffic?
  // TODO Day 6: check the database here before returning ready.
  app.get('/readyz', async () => ({ ready: true }));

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
