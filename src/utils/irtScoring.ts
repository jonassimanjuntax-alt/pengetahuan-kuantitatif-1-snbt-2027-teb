import type { AnswersMap, IRTQuestionResult, IRTScoreReport, QuestionItem } from '../types/exam';

/**
 * 1PL / Rasch logistic probability function:
 * P(X_i = 1 | theta, b_i) = 1 / (1 + exp(-(theta - b_i)))
 * No discrimination (a_i = 1) or guessing (c_i = 0) parameters are fabricated.
 */
export function raschProbability(theta: number, difficulty: number): number {
  const z = theta - difficulty;
  if (z >= 35) return 1;
  if (z <= -35) return 0;
  return 1 / (1 + Math.exp(-z));
}

/**
 * Normalize a user's answer for fair comparison:
 * - For short_answer: trims whitespace, removes trailing zeros/spaces, accepts exact whole number match.
 * - For choice questions: trims & uppercases.
 */
export function normalizeAnswer(value: string | undefined, questionType: QuestionItem['type']): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (questionType === 'short_answer') {
    const cleaned = trimmed.replace(/\s+/g, '');
    if (/^\d+$/.test(cleaned)) {
      return String(parseInt(cleaned, 10));
    }
    return cleaned;
  }
  return trimmed.toUpperCase();
}

export function isQuestionAnswered(value: string | undefined): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function isAnswerCorrect(question: QuestionItem, userAnswer: string | undefined): boolean {
  const normUser = normalizeAnswer(userAnswer, question.type);
  if (!normUser) return false;
  const normCorrect = normalizeAnswer(question.correctAnswer, question.type);
  return normUser === normCorrect;
}

/**
 * Estimate student ability (theta) using 1PL/Rasch Model with
 * mild Gaussian prior (MAP estimation, N(0, 1.6^2)) so extreme response
 * patterns (0/20 or 20/20) converge cleanly to finite, monotonic values.
 *
 * Log-posterior: sum[ x_i * log(p_i) + (1 - x_i) * log(1 - p_i) ] - theta^2 / (2 * sigma^2)
 * First derivative: sum(x_i - p_i) - theta / sigma^2
 * Second derivative: -sum(p_i * (1 - p_i)) - 1 / sigma^2
 */
export function estimateRaschTheta(
  responses: Array<{ difficulty: number; correct: boolean }>
): number {
  if (responses.length === 0) return -3;

  const priorVariance = 1.6 * 1.6;
  let theta = 0;

  for (let iter = 0; iter < 40; iter++) {
    let firstDeriv = -theta / priorVariance;
    let secondDeriv = -1 / priorVariance;

    for (const item of responses) {
      const p = raschProbability(theta, item.difficulty);
      const x = item.correct ? 1 : 0;
      firstDeriv += x - p;
      secondDeriv -= p * (1 - p);
    }

    const step = firstDeriv / secondDeriv;
    theta -= step;

    if (theta > 4) theta = 4;
    if (theta < -4) theta = -4;

    if (Math.abs(step) < 1e-6) break;
  }

  return theta;
}

/**
 * Map Rasch ability theta to SNBT-style 200–800 scale.
 * Anchors:
 * - If all answers are blank/wrong (0 correct) -> strictly 200.
 * - If all answers are correct (N/N) -> strictly 800.
 * - Intermediate values are smoothly mapped via the exact monotonic Rasch MAP range
 *   so every additional correct answer (and harder item answered correctly) strictly increases score.
 */
export function mapThetaToSnbtScale(
  theta: number,
  thetaMin: number,
  thetaMax: number,
  correctCount: number,
  totalCount: number
): number {
  if (totalCount === 0 || correctCount === 0) return 200;
  if (correctCount === totalCount) return 800;

  const span = Math.max(thetaMax - thetaMin, 1e-6);
  const ratio = (theta - thetaMin) / span;
  const clampedRatio = Math.max(0, Math.min(1, ratio));
  return Math.round(200 + clampedRatio * 600);
}

export function getAbilityEvaluation(score: number, accuracyPercent: number): {
  level: string;
  summary: string;
  recommendation: string;
} {
  if (score >= 700) {
    return {
      level: 'Sangat Siap (Elite PTN)',
      summary: 'Penguasaan konsep aljabar, geometri, logika kuantitatif, dan analisis kecukupan data sudah sangat solid.',
      recommendation: 'Pertahankan ketelitian pada soal kecukupan data dan latih manajemen waktu di bawah 1 menit per soal.',
    };
  }
  if (score >= 580) {
    return {
      level: 'Kuat & Kompetitif',
      summary: 'Fondasi matematika SNBT sudah baik dan mampu menyelesaikan sebagian besar tipe soal menengah hingga sulit.',
      recommendation: 'Fokus meninjau ulang soal perbandingan P-Q dan kecukupan data agar skor menembus zona aman PTN favorit.',
    };
  }
  if (score >= 460) {
    return {
      level: 'Berkembang Baik',
      summary: 'Pemahaman soal dasar cukup terjaga, namun masih ada peluang besar pada soal analisis berlapis dan geometri koordinat.',
      recommendation: `Dengan akurasi ${accuracyPercent}%, pelajari kembali Pembahasan Formal lalu latih strategi eliminasi pada Cara Cepat.`,
    };
  }
  return {
    level: 'Perlu Penguatan Konsep',
    summary: 'Tahap awal ini bagus untuk memetakan materi yang paling sering menimbulkan kekeliruan saat simulasi.',
    recommendation: 'Mulai dari penguasaan operasi aljabar, fungsi kuadrat, dan sifat segitiga/prisma sebelum mengulang try out.',
  };
}

export function calculateIRTReport(questions: QuestionItem[], answers: AnswersMap): IRTScoreReport {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const responses: Array<{ difficulty: number; correct: boolean }> = [];
  const rawResults: Array<{
    question: QuestionItem;
    userAnswer: string;
    status: 'correct' | 'wrong' | 'blank';
  }> = [];

  for (const q of questions) {
    const userRaw = answers[q.number] ?? '';
    const normUser = normalizeAnswer(userRaw, q.type);
    if (!normUser) {
      blankCount += 1;
      // Blank items are scored incorrect (0) in SNBT Rasch scoring
      responses.push({ difficulty: q.raschDifficulty, correct: false });
      rawResults.push({ question: q, userAnswer: '', status: 'blank' });
    } else if (normUser === normalizeAnswer(q.correctAnswer, q.type)) {
      correctCount += 1;
      responses.push({ difficulty: q.raschDifficulty, correct: true });
      rawResults.push({ question: q, userAnswer: normUser, status: 'correct' });
    } else {
      wrongCount += 1;
      responses.push({ difficulty: q.raschDifficulty, correct: false });
      rawResults.push({ question: q, userAnswer: normUser, status: 'wrong' });
    }
  }

  const theta = estimateRaschTheta(responses);
  const thetaMin = estimateRaschTheta(questions.map((q) => ({ difficulty: q.raschDifficulty, correct: false })));
  const thetaMax = estimateRaschTheta(questions.map((q) => ({ difficulty: q.raschDifficulty, correct: true })));

  const score = mapThetaToSnbtScale(theta, thetaMin, thetaMax, correctCount, totalQuestions);
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const answeredPercent =
    totalQuestions > 0 ? Math.round(((correctCount + wrongCount) / totalQuestions) * 100) : 0;

  const evalInfo = getAbilityEvaluation(score, accuracyPercent);

  const questionResults: IRTQuestionResult[] = rawResults.map(({ question, userAnswer, status }) => ({
    number: question.number,
    topic: question.topic,
    userAnswer,
    correctAnswer: question.correctAnswer,
    status,
    raschDifficulty: question.raschDifficulty,
    expectedProb: Math.round(raschProbability(theta, question.raschDifficulty) * 100) / 100,
  }));

  return {
    score,
    theta: Math.round(theta * 100) / 100,
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions,
    accuracyPercent,
    answeredPercent,
    evaluationLevel: evalInfo.level,
    evaluationSummary: evalInfo.summary,
    recommendation: evalInfo.recommendation,
    questionResults,
  };
}
