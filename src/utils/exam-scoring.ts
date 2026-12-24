import {
  CHAPTERS,
  CONDITIONAL_CHAPTER_MIN,
  PASS_CHAPTER_MIN,
  PASS_TOTAL_MIN,
  TOTAL_COEFFICIENT,
} from '@/data/chapters';
import type { ChapterId, MockExamAttempt, Question } from '@/data/types';

export function calculatePercent(
  correct: number,
  wrong: number,
  total: number,
  hasNegativeMarking: boolean
): number {
  if (total === 0) return 0;
  const raw = hasNegativeMarking ? (3 * correct - wrong) / (3 * total) : correct / total;
  return Math.round(raw * 1000) / 10;
}

export function evaluateMockExam(
  questions: Question[],
  selectedAnswers: Record<string, number>,
  hasNegativeMarking: boolean
): MockExamAttempt {
  let totalCorrect = 0;
  let totalWrong = 0;
  let totalUnanswered = 0;

  const chapterScores = {} as Record<ChapterId, number>;
  let weightedNumerator = 0;
  let activeCoeffSum = 0;

  for (const ch of CHAPTERS) {
    const chQuestions = questions.filter((q) => q.chapterId === ch.id);
    if (chQuestions.length === 0) {
      chapterScores[ch.id] = 0;
      continue;
    }

    let c = 0;
    let w = 0;
    for (const q of chQuestions) {
      const sel = selectedAnswers[q.id];
      if (sel === undefined) {
        totalUnanswered += 1;
      } else if (sel === q.correctIndex) {
        c += 1;
        totalCorrect += 1;
      } else {
        w += 1;
        totalWrong += 1;
      }
    }

    const score = calculatePercent(c, w, chQuestions.length, hasNegativeMarking);
    chapterScores[ch.id] = score;
    weightedNumerator += score * ch.coefficient;
    activeCoeffSum += ch.coefficient;
  }

  const weightedScore =
    activeCoeffSum > 0
      ? Math.round((weightedNumerator / activeCoeffSum) * 10) / 10
      : Math.round((weightedNumerator / TOTAL_COEFFICIENT) * 10) / 10;

  const activeChapters = CHAPTERS.filter((ch) =>
    questions.some((q) => q.chapterId === ch.id)
  );
  const failedChapters = activeChapters.filter(
    (ch) => chapterScores[ch.id] < PASS_CHAPTER_MIN
  );

  let status: MockExamAttempt['status'] = 'نیاز به تلاش بیشتر';
  let conditionalChapterId: ChapterId | undefined;

  if (weightedScore >= PASS_TOTAL_MIN && failedChapters.length === 0) {
    status = 'قبول قطعی';
  } else if (
    weightedScore >= PASS_TOTAL_MIN &&
    failedChapters.length === 1 &&
    chapterScores[failedChapters[0].id] >= CONDITIONAL_CHAPTER_MIN
  ) {
    status = 'قبول مشروط تک‌درس';
    conditionalChapterId = failedChapters[0].id;
  }

  return {
    id: `mock-${Date.now()}`,
    dateIso: new Date().toISOString(),
    totalQuestions: questions.length,
    correct: totalCorrect,
    wrong: totalWrong,
    unanswered: totalUnanswered,
    hasNegativeMarking,
    weightedScore,
    chapterScores,
    status,
    conditionalChapterId,
  };
}
