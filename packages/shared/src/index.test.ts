import { describe, it, expect } from 'vitest';
import { animalSchema, quizQuestionSchema, ANIMALS } from './index';

describe('animalSchema', () => {
  it('accepts a valid animal', () => {
    const result = animalSchema.safeParse({
      id: 'lion', name: 'Lion', emoji: '🦁', sound: 'Roar!',
      fact: "A lion's roar can be heard from 5 miles away.", habitat: 'Savanna',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an animal missing a required field', () => {
    const result = animalSchema.safeParse({ id: 'lion', name: 'Lion' });
    expect(result.success).toBe(false);
  });
});

describe('quizQuestionSchema', () => {
  it('accepts a question with exactly 3 options', () => {
    const result = quizQuestionSchema.safeParse({
      sound: 'Roar!', options: ['Lion', 'Elephant', 'Penguin'], answer: 'Lion',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a question with 2 options', () => {
    const result = quizQuestionSchema.safeParse({
      sound: 'Roar!', options: ['Lion', 'Elephant'], answer: 'Lion',
    });
    expect(result.success).toBe(false);
  });
});

describe('ANIMALS', () => {
  it('has 6 animals', () => {
    expect(ANIMALS).toHaveLength(6);
  });

  it('every animal passes the schema', () => {
    for (const animal of ANIMALS) {
      expect(animalSchema.safeParse(animal).success).toBe(true);
    }
  });
});
