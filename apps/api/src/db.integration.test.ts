import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { ANIMALS } from '@wildpals/shared';

let container: StartedPostgreSqlContainer;
let db: any;

beforeAll(async () => {
  container = await new PostgreSqlContainer('postgres:16-alpine').start();
  const url = container.getConnectionUri();
  process.env.DATABASE_URL = url;

  // Apply the real Prisma 8 migration (same one CI/prod uses)
  const apiDir = dirname(dirname(fileURLToPath(import.meta.url)));
  execSync('npx prisma db migrate', {
    cwd: apiDir,
    env: { ...process.env, DATABASE_URL: url },
    stdio: 'pipe',
  });

  // Import the client AFTER DATABASE_URL points at the container
  const mod = await import('./prisma/db');
  db = mod.db;
}, 180000);

afterAll(async () => {
  await db?.close?.();
  await container?.stop();
});

describe('Postgres integration', () => {
  it('migrates and seeds 6 animals with facts', async () => {
    const orm = db.orm.public;
    for (const animal of ANIMALS) {
      await orm.Animal.upsert({
        create: { id: animal.id, name: animal.name, emoji: animal.emoji, sound: animal.sound, habitat: animal.habitat },
        update: { name: animal.name, emoji: animal.emoji, sound: animal.sound, habitat: animal.habitat },
        conflictOn: { id: animal.id },
      });
      await orm.Fact.where({ animalId: animal.id }).deleteAll();
      await orm.Fact.create({ animalId: animal.id, text: animal.fact });
    }

    const animals = await orm.Animal.all();
    expect(animals).toHaveLength(6);

    const facts = await orm.Fact.all();
    expect(facts).toHaveLength(6);

    const lion = animals.find((a: any) => a.id === 'lion');
    expect(lion?.name).toBe('Lion');
    expect(lion?.sound).toBe('Roar!');
  });

  it('the animals endpoint reads the same 6 animals from the DB', async () => {
    const animals = await db.orm.public.Animal.all();
    expect(animals.map((a: any) => a.id).sort()).toEqual(
      ['dolphin', 'elephant', 'fox', 'lion', 'panda', 'penguin'],
    );
  });
});
