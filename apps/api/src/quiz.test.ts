import { describe, it, expect } from 'vitest';
import { buildQuiz } from './quiz';
import { quizQuestionSchema } from '@wildpals/shared';

describe('buildQuiz', () => {
  it('returns the requested number of questions', () => {
    expect(buildQuiz(3)).toHaveLength(3);
    expect(buildQuiz(1)).toHaveLength(1);
    expect(buildQuiz(6)).toHaveLength(6);
  });

  it('every question passes the schema', () => {
    for (const q of buildQuiz(5)) {
      expect(quizQuestionSchema.safeParse(q).success).toBe(true);
    }
  });

  it('the answer is always one of the options', () => {
    for (const q of buildQuiz(5)) {
      expect(q.options).toContain(q.answer);
    }
  });

  it('never repeats an animal in one quiz', () => {
    const sounds = buildQuiz(6).map((q) => q.sound);
    expect(new Set(sounds).size).toBe(6);
  });
});
