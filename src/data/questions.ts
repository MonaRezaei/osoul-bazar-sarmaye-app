import { QUESTIONS_PART_1 } from './questions-part1';
import { QUESTIONS_PART_2 } from './questions-part2';
import { QUESTIONS_PART_3 } from './questions-part3';
import { QUESTIONS_PART_4 } from './questions-part4';
import type { ChapterId, Question } from './types';

export const QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
];

export function getQuestionsByChapter(chapterId: ChapterId): Question[] {
  return QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}
