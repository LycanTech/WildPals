import { z } from 'zod';

export const animalSchema = z.object({
  id: z.string(),
  name: z.string(),
  emoji: z.string(),
  sound: z.string(),
  fact: z.string(),
  habitat: z.string(),
});

export type Animal = z.infer<typeof animalSchema>;

export const quizQuestionSchema = z.object({
  sound: z.string(),
  options: z.array(z.string()).length(3),
  answer: z.string(),
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

export const ANIMALS: Animal[] = [
  { id: 'lion', name: 'Lion', emoji: '🦁', sound: 'Roar!', fact: "A lion's roar can be heard from 5 miles away.", habitat: 'Savanna' },
  { id: 'elephant', name: 'Elephant', emoji: '🐘', sound: 'Trumpet!', fact: 'Elephants are the largest land animals on Earth.', habitat: 'Savanna & Forest' },
  { id: 'penguin', name: 'Penguin', emoji: '🐧', sound: 'Honk!', fact: "Penguins can't fly, but they swim like torpedoes.", habitat: 'Antarctica' },
  { id: 'panda', name: 'Panda', emoji: '🐼', sound: 'Bleat!', fact: 'Giant pandas spend 10 to 16 hours a day eating bamboo.', habitat: "China's mountain forests" },
  { id: 'fox', name: 'Fox', emoji: '🦊', sound: 'Yip!', fact: "Foxes use the Earth's magnetic field to hunt.", habitat: 'Forests & fields' },
  { id: 'dolphin', name: 'Dolphin', emoji: '🐬', sound: 'Click!', fact: 'Dolphins call each other by name with signature whistles.', habitat: 'Ocean' },
];
