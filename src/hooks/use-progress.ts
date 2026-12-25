import { useCallback, useSyncExternalStore } from 'react';

import type {
  ChapterId,
  MockExamAttempt,
  StudyPlanDuration,
  UserProgress,
} from '@/data/types';
import { storage } from '@/utils/storage';

const PROGRESS_KEY = 'osoul_prep_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  answers: {},
  bookmarks: [],
  formulaBookmarks: [],
  completedDays: [],
  planDuration: 1,
  completedDaysByPlan: { 1: [], 2: [], 3: [] },
  completedOptionEpisodes: [],
  mockAttempts: [],
};

function normalizePlanDuration(duration: unknown): StudyPlanDuration {
  if (duration === 2 || duration === 3) return duration;
  return 1;
}

function getCompletedForPlan(progress: UserProgress, duration: StudyPlanDuration): number[] {
  const fromMap = progress.completedDaysByPlan?.[duration];
  if (Array.isArray(fromMap)) return fromMap;
  if (duration === 1) return progress.completedDays ?? [];
  return [];
}

export function useProgress() {
  const progress = useSyncExternalStore(
    (cb) => storage.subscribe(PROGRESS_KEY, cb),
    () => storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS),
    () => DEFAULT_PROGRESS
  );

  const planDuration = normalizePlanDuration(progress.planDuration);
  const activeCompletedDays = getCompletedForPlan(progress, planDuration);

  const recordAnswer = useCallback(
    (questionId: string, chapterId: ChapterId, selectedIndex: number, isCorrect: boolean) => {
      const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
      storage.set<UserProgress>(PROGRESS_KEY, {
        ...current,
        answers: {
          ...current.answers,
          [questionId]: {
            questionId,
            chapterId,
            selectedIndex,
            isCorrect,
            updatedAt: Date.now(),
          },
        },
      });
    },
    []
  );

  const toggleBookmark = useCallback((questionId: string) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const exists = current.bookmarks.includes(questionId);
    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      bookmarks: exists
        ? current.bookmarks.filter((id) => id !== questionId)
        : [...current.bookmarks, questionId],
    });
  }, []);

  const toggleFormulaBookmark = useCallback((formulaId: string) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const exists = current.formulaBookmarks.includes(formulaId);
    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      formulaBookmarks: exists
        ? current.formulaBookmarks.filter((id) => id !== formulaId)
        : [...current.formulaBookmarks, formulaId],
    });
  }, []);

  const setPlanDuration = useCallback((duration: StudyPlanDuration) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const existingMap = {
      1: getCompletedForPlan(current, 1),
      2: getCompletedForPlan(current, 2),
      3: getCompletedForPlan(current, 3),
    };
    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      planDuration: duration,
      completedDaysByPlan: existingMap,
    });
  }, []);

  const toggleStudyDay = useCallback((day: number, targetDuration?: StudyPlanDuration) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const activeDuration = targetDuration ?? normalizePlanDuration(current.planDuration);
    const currentDays = getCompletedForPlan(current, activeDuration);
    const exists = currentDays.includes(day);
    const updatedDays = exists
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day].sort((a, b) => a - b);

    const nextMap = {
      1: getCompletedForPlan(current, 1),
      2: getCompletedForPlan(current, 2),
      3: getCompletedForPlan(current, 3),
      [activeDuration]: updatedDays,
    };

    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      completedDays: activeDuration === 1 ? updatedDays : current.completedDays,
      completedDaysByPlan: nextMap,
    });
  }, []);

  const addMockAttempt = useCallback((attempt: MockExamAttempt) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      mockAttempts: [attempt, ...current.mockAttempts].slice(0, 20),
    });
  }, []);

  const toggleOptionEpisode = useCallback((episodeId: string) => {
    const current = storage.get<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
    const list = current.completedOptionEpisodes ?? [];
    const exists = list.includes(episodeId);
    storage.set<UserProgress>(PROGRESS_KEY, {
      ...current,
      completedOptionEpisodes: exists
        ? list.filter((id) => id !== episodeId)
        : [...list, episodeId],
    });
  }, []);

  const resetProgress = useCallback(() => {
    storage.set<UserProgress>(PROGRESS_KEY, DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    planDuration,
    activeCompletedDays,
    completedOptionEpisodes: progress.completedOptionEpisodes ?? [],
    recordAnswer,
    toggleBookmark,
    toggleFormulaBookmark,
    setPlanDuration,
    toggleStudyDay,
    toggleOptionEpisode,
    addMockAttempt,
    resetProgress,
  };
}
