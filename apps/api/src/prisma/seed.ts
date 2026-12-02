import { ANIMALS } from '@wildpals/shared';
import { db } from './db';

const orm = db.orm.public;

async function main() {
  for (const animal of ANIMALS) {
    await orm.Animal.upsert({
      create: {
        id: animal.id,
        name: animal.name,
        emoji: animal.emoji,
        sound: animal.sound,
        habitat: animal.habitat,
      },
      update: {
        name: animal.name,
        emoji: animal.emoji,
        sound: animal.sound,
        habitat: animal.habitat,
      },
      conflictOn: { id: animal.id },
    });
    await orm.Fact.where({ animalId: animal.id }).deleteAll();
    await orm.Fact.create({ animalId: animal.id, text: animal.fact });
  }
  console.log(`Seeded ${ANIMALS.length} animals`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.close();
  });
