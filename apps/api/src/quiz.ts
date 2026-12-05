import { ANIMALS, type QuizQuestion } from '@wildpals/shared';

export function buildQuiz(count: number): QuizQuestion[] {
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
