export type QuestionType =
  | 'multiple_choice'
  | 'complex_choice'
  | 'pq_comparison'
  | 'short_answer'
  | 'data_sufficiency';

export interface QuestionOption {
  label: string;
  content: string;
  spokenText?: string;
}

export interface PQTableData {
  pHeader: string;
  qHeader: string;
  pValue: string;
  qValue: string;
  pSpoken: string;
  qSpoken: string;
}

export interface QuestionStimulusImage {
  src: string;
  alt: string;
  caption?: string;
  spokenDescription: string;
  maxWidthClass?: string;
}

export interface QuestionExplanation {
  formal: {
    concept: string;
    known: string[];
    asked: string;
    formula?: string;
    steps: string[];
    whyCorrect: string;
    whyOthersWrong?: string[];
  };
  fastTrack: {
    strategyTitle: string;
    steps: string[];
    snbtTip: string;
  };
  conclusion: {
    answerLabel: string;
    reminder: string;
  };
  spokenFormal: string;
  spokenFastTrack: string;
}

export interface QuestionItem {
  number: number;
  type: QuestionType;
  /** Difficulty parameter b_i on logit scale for 1PL/Rasch IRT model */
  raschDifficulty: number;
  topic: string;
  prompt: string;
  /** Optional statements list for complex MC ((1)-(4)) or data sufficiency ((1)-(2)) */
  statements?: { label: string; content: string; spokenText?: string }[];
  /** Optional prompt suffix appearing after statements */
  promptAfterStatements?: string;
  /** Optional P/Q comparison table */
  pqTable?: PQTableData;
  /** Optional note below prompt (e.g. "( isi dengan bilangan cacah )") */
  inputHint?: string;
  /** Multiple choice options (omitted for short_answer) */
  options?: QuestionOption[];
  /** Canonical correct answer: option label ('A'-'E') or numeric string ('32') */
  correctAnswer: string;
  /** Optional individual stimulus image (for standalone question with image like No. 4) */
  stimulusImage?: QuestionStimulusImage;
  /** Natural spoken text for the question prompt (excluding shared stimulus) */
  spokenQuestion: string;
  /** Language of the question text */
  lang: 'id' | 'en';
  explanation: QuestionExplanation;
}

export interface SlideGroup {
  id: string;
  title: string;
  /** Short group label for navigation */
  navLabel: string;
  /** Exact PDF page reference(s) */
  pdfPageLabel: string;
  /** Motivation quote unique to this slide */
  motivation: string;
  /** Shared stimulus shown persistently alongside all questions in this group */
  sharedStimulus?: {
    text: string;
    image?: QuestionStimulusImage;
    spokenText: string;
  };
  /** Ordered questions belonging to this slide */
  questions: QuestionItem[];
}

export type AnswersMap = Record<number, string>;

export interface PersistedExamState {
  started: boolean;
  currentSlideIndex: number;
  answers: AnswersMap;
  submitted: boolean;
  submittedAt: number | null;
}

export interface IRTQuestionResult {
  number: number;
  topic: string;
  userAnswer: string;
  correctAnswer: string;
  status: 'correct' | 'wrong' | 'blank';
  raschDifficulty: number;
  expectedProb: number;
}

export interface IRTScoreReport {
  score: number; // 200 to 800
  theta: number; // estimated ability on logit scale
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  answeredPercent: number;
  evaluationLevel: string;
  evaluationSummary: string;
  recommendation: string;
  questionResults: IRTQuestionResult[];
}
