import type { PersistedExamState } from '../types/exam';

const STORAGE_KEY = 'pk_gacor_mister_jonas_1_state_v1';

export const DEFAULT_EXAM_STATE: PersistedExamState = {
  started: false,
  currentSlideIndex: 0,
  answers: {},
  submitted: false,
  submittedAt: null,
};

export function loadExamState(maxSlideIndex: number): PersistedExamState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_EXAM_STATE;

    const parsed = JSON.parse(raw) as Partial<PersistedExamState>;
    const safeSlide =
      typeof parsed.currentSlideIndex === 'number' &&
      Number.isInteger(parsed.currentSlideIndex) &&
      parsed.currentSlideIndex >= 0 &&
      parsed.currentSlideIndex <= maxSlideIndex
        ? parsed.currentSlideIndex
        : 0;

    const safeAnswers: Record<number, string> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (Number.isInteger(num) && num >= 1 && typeof v === 'string') {
          safeAnswers[num] = v;
        }
      }
    }

    return {
      started: Boolean(parsed.started),
      currentSlideIndex: safeSlide,
      answers: safeAnswers,
      submitted: Boolean(parsed.submitted),
      submittedAt: typeof parsed.submittedAt === 'number' ? parsed.submittedAt : null,
    };
  } catch {
    return DEFAULT_EXAM_STATE;
  }
}

export function saveExamState(state: PersistedExamState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota/privacy mode errors
  }
}

export function clearExamState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Gracefully ignore storage errors
  }
}
