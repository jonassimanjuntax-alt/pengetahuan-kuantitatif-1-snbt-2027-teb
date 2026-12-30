import type { QuestionItem, SlideGroup } from '../types/exam';

/**
 * Converts inline LaTeX math symbols to clean, natural Indonesian speech phrasing.
 * Prevents the Web Speech API from reading backslashes or raw braces aloud.
 */
export function mathToIndonesianSpeech(input: string): string {
  return input
    // Strip display/inline math delimiters
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    // Fractions: \frac{a}{b} -> a per b
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 per $2')
    // Square roots
    .replace(/\\sqrt\{([^}]+)\}/g, 'akar $1')
    // Overline segment
    .replace(/\\overline\{([^}]+)\}/g, 'ruas garis $1')
    // Common trig & math functions
    .replace(/\\cos/g, 'kosinus')
    .replace(/\\sin/g, 'sinus')
    .replace(/\\tan/g, 'tangen')
    .replace(/\\alpha/g, 'alfa')
    .replace(/\\circ/g, ' derajat')
    .replace(/\\triangle/g, 'segitiga ')
    .replace(/\\perp/g, 'tegak lurus')
    .replace(/\\times/g, ' dikali ')
    .replace(/\\div/g, ' dibagi ')
    .replace(/\\cdot/g, ' dikali ')
    .replace(/\\dots/g, ' dan seterusnya ')
    .replace(/\\ldots/g, ' dan seterusnya ')
    .replace(/\\le/g, ' kurang dari atau sama dengan ')
    .replace(/\\ge/g, ' lebih dari atau sama dengan ')
    .replace(/\\neq/g, ' tidak sama dengan ')
    .replace(/\\approx/g, ' kira-kira sama dengan ')
    .replace(/\\iff/g, ' jika dan hanya jika ')
    .replace(/\\implies/g, ' maka ')
    .replace(/\\in/g, ' anggota ')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\phantom\{[^}]+\}/g, '')
    // Subscripts & powers
    .replace(/\^2\b/g, ' kuadrat')
    .replace(/\^3\b/g, ' pangkat tiga')
    .replace(/\^\{([^}]+)\}/g, ' pangkat $1')
    .replace(/\^([a-zA-Z0-9])/g, ' pangkat $1')
    .replace(/\_\{([^}]+)\}/g, ' indeks $1')
    .replace(/\_([a-zA-Z0-9])/g, ' $1')
    // Remove leftover LaTeX control commands & braces
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, ' ')
    // Symbols
    .replace(/</g, ' kurang dari ')
    .replace(/>/g, ' lebih dari ')
    .replace(/=/g, ' sama dengan ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildQuestionNarration(question: QuestionItem, includeSharedStimulusText?: string): string {
  const parts: string[] = [];

  if (includeSharedStimulusText) {
    parts.push(`Stimulus soal. ${includeSharedStimulusText}`);
  }

  parts.push(`Soal nomor ${question.number}.`);

  if (question.stimulusImage?.spokenDescription) {
    parts.push(question.stimulusImage.spokenDescription);
  }

  parts.push(question.spokenQuestion);

  if (question.statements && question.statements.length > 0) {
    for (const stmt of question.statements) {
      parts.push(`Pernyataan ${stmt.label}: ${stmt.spokenText ?? mathToIndonesianSpeech(stmt.content)}.`);
    }
  }

  if (question.promptAfterStatements) {
    parts.push(mathToIndonesianSpeech(question.promptAfterStatements));
  }

  if (question.pqTable) {
    parts.push(
      `Tabel perbandingan kuantitas. Kolom P bernilai ${question.pqTable.pSpoken}. Kolom Q bernilai ${question.pqTable.qSpoken}.`
    );
  }

  if (question.options && question.options.length > 0) {
    parts.push('Pilihan jawaban.');
    for (const opt of question.options) {
      parts.push(`Pilihan ${opt.label}: ${opt.spokenText ?? mathToIndonesianSpeech(opt.content)}.`);
    }
  } else if (question.type === 'short_answer') {
    parts.push('Isi jawaban Anda dengan bilangan cacah.');
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

export function buildSlideNarration(slide: SlideGroup): string {
  const parts: string[] = [];

  if (slide.sharedStimulus) {
    parts.push(`Kelompok soal ${slide.navLabel}. Stimulus bersama: ${slide.sharedStimulus.spokenText}`);
    if (slide.sharedStimulus.image?.spokenDescription) {
      parts.push(slide.sharedStimulus.image.spokenDescription);
    }
  }

  for (const q of slide.questions) {
    parts.push(buildQuestionNarration(q));
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

export function buildExplanationNarration(question: QuestionItem): string {
  return [
    `Pembahasan soal nomor ${question.number}.`,
    `Pembahasan formal. ${question.explanation.spokenFormal}`,
    `Pembahasan cara cepat. ${question.explanation.spokenFastTrack}`,
    `Kesimpulan. Jawaban yang benar adalah ${question.explanation.conclusion.answerLabel}. ${question.explanation.conclusion.reminder}`,
  ]
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}
