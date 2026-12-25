export type ChapterId =
  | 'financial-statements'
  | 'markets-instruments'
  | 'corporate-finance'
  | 'economics'
  | 'quantitative-methods'
  | 'islamic-market'
  | 'regulations';

export type Difficulty = 'پایه' | 'متوسط' | 'آزمونی';

export type StudyPlanDuration = 1 | 2 | 3;

export interface Chapter {
  id: ChapterId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  examQuestionsCount: number;
  coefficient: 3 | 4;
  accentColor: string;
  materialIcon:
    | 'account-balance-wallet'
    | 'show-chart'
    | 'business-center'
    | 'public'
    | 'calculate'
    | 'balance'
    | 'gavel';
  sfSymbol: string;
  keyTopics: string[];
  examTip: string;
}

export interface LessonSection {
  title: string;
  summary: string;
  example?: string;
  examKey: string;
}

export interface ChapterLesson {
  chapterId: ChapterId;
  readingMinutes: number;
  intro: string;
  sections: LessonSection[];
  quickCheatsheet: string[];
}

export interface Question {
  id: string;
  chapterId: ChapterId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
  difficulty: Difficulty;
  formulaId?: string;
  topic?: string;
  keyTip?: string;
}

export interface FormulaVariable {
  symbol: string;
  meaning: string;
}

export interface FormulaItem {
  id: string;
  chapterId: ChapterId;
  title: string;
  englishTitle: string;
  expression: string;
  purpose: string;
  whenToUse: string;
  variables: FormulaVariable[];
  exampleProblem: string;
  exampleSolution: string[];
  exampleAnswer: string;
  examTrap: string;
}

export interface StudyDay {
  day: number;
  week: number;
  month: 1 | 2 | 3;
  title: string;
  focus: string;
  chapterId?: ChapterId;
  formulaCategory?: ChapterId;
  isMockExam?: boolean;
  isReviewDay?: boolean;
  estimatedMinutes: number;
  tasks: string[];
}

export interface AnswerRecord {
  questionId: string;
  chapterId: ChapterId;
  selectedIndex: number;
  isCorrect: boolean;
  updatedAt: number;
}

export interface MockExamAttempt {
  id: string;
  dateIso: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  unanswered: number;
  hasNegativeMarking: boolean;
  weightedScore: number;
  chapterScores: Record<ChapterId, number>;
  status: 'قبول قطعی' | 'قبول مشروط تک‌درس' | 'نیاز به تلاش بیشتر';
  conditionalChapterId?: ChapterId;
}

export interface UserProgress {
  answers: Record<string, AnswerRecord>;
  bookmarks: string[];
  formulaBookmarks: string[];
  completedDays: number[];
  planDuration?: StudyPlanDuration;
  completedDaysByPlan?: Partial<Record<StudyPlanDuration, number[]>>;
  completedOptionEpisodes?: string[];
  mockAttempts: MockExamAttempt[];
}
