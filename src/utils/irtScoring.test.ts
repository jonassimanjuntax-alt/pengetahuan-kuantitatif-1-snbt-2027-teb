import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIRTReport,
  estimateRaschTheta,
  isAnswerCorrect,
  normalizeAnswer,
  raschProbability,
} from './irtScoring';
import { mathToIndonesianSpeech } from './speechText';
import type { QuestionItem } from '../types/exam';

function makeMockQuestion(number: number, difficulty: number, correctAnswer: string, type: QuestionItem['type'] = 'multiple_choice'): QuestionItem {
  return {
    number,
    type,
    raschDifficulty: difficulty,
    topic: 'Test Topic',
    prompt: `Soal ${number}`,
    correctAnswer,
    spokenQuestion: `Soal ${number}`,
    lang: 'id',
    explanation: {
      formal: {
        concept: 'Konsep',
        known: [],
        asked: 'Ditanya',
        steps: ['Langkah 1'],
        whyCorrect: 'Benar',
      },
      fastTrack: {
        strategyTitle: 'Trik',
        steps: ['Cepat'],
        snbtTip: 'Tip',
      },
      conclusion: {
        answerLabel: correctAnswer,
        reminder: 'Ingat',
      },
      spokenFormal: 'Formal',
      spokenFastTrack: 'Cepat',
    },
  };
}

test('raschProbability obeys exact 1PL logistic formula', () => {
  assert.equal(raschProbability(0, 0), 0.5);
  assert.ok(raschProbability(1, 0) > 0.7);
  assert.ok(raschProbability(-1, 0) < 0.3);
});

test('normalizeAnswer handles multiple choice and short answer integers', () => {
  assert.equal(normalizeAnswer(' e ', 'multiple_choice'), 'E');
  assert.equal(normalizeAnswer(' 032 ', 'short_answer'), '32');
  assert.equal(normalizeAnswer('   ', 'short_answer'), '');
});

test('isAnswerCorrect evaluates both choice and short_answer correctly', () => {
  const mc = makeMockQuestion(1, -1, 'E', 'multiple_choice');
  const sa = makeMockQuestion(18, 0.5, '32', 'short_answer');

  assert.equal(isAnswerCorrect(mc, 'e'), true);
  assert.equal(isAnswerCorrect(mc, 'A'), false);
  assert.equal(isAnswerCorrect(sa, '32'), true);
  assert.equal(isAnswerCorrect(sa, '032'), true);
  assert.equal(isAnswerCorrect(sa, '31'), false);
});

test('estimateRaschTheta is strictly monotonic with more correct items', () => {
  const low = estimateRaschTheta([
    { difficulty: -1, correct: false },
    { difficulty: 0, correct: false },
    { difficulty: 1, correct: false },
  ]);
  const mid = estimateRaschTheta([
    { difficulty: -1, correct: true },
    { difficulty: 0, correct: false },
    { difficulty: 1, correct: false },
  ]);
  const high = estimateRaschTheta([
    { difficulty: -1, correct: true },
    { difficulty: 0, correct: true },
    { difficulty: 1, correct: true },
  ]);
  assert.ok(low < mid);
  assert.ok(mid < high);
});

test('calculateIRTReport maps extremes strictly to 200 and 800 and rewards harder items', () => {
  const questions = [
    makeMockQuestion(1, -1.2, 'E'),
    makeMockQuestion(2, -0.4, 'C'),
    makeMockQuestion(3, 0.4, 'A'),
    makeMockQuestion(4, 1.3, 'B'),
  ];

  const allBlank = calculateIRTReport(questions, {});
  assert.equal(allBlank.score, 200);
  assert.equal(allBlank.blankCount, 4);
  assert.equal(allBlank.correctCount, 0);

  const allWrong = calculateIRTReport(questions, { 1: 'A', 2: 'A', 3: 'B', 4: 'A' });
  assert.equal(allWrong.score, 200);
  assert.equal(allWrong.wrongCount, 4);

  const allRight = calculateIRTReport(questions, { 1: 'E', 2: 'C', 3: 'A', 4: 'B' });
  assert.equal(allRight.score, 800);
  assert.equal(allRight.accuracyPercent, 100);

  const partial = calculateIRTReport(questions, { 1: 'E', 2: 'C', 3: 'B' });
  assert.ok(partial.score > 200 && partial.score < 800);
  assert.equal(partial.correctCount, 2);
  assert.equal(partial.wrongCount, 1);
  assert.equal(partial.blankCount, 1);
});

test('mathToIndonesianSpeech converts common LaTeX into readable Indonesian', () => {
  const spoken = mathToIndonesianSpeech('$\\sqrt{d} \\div 10 = \\frac{3}{5}$');
  assert.equal(spoken, 'akar d dibagi 10 sama dengan 3 per 5');

  const trig = mathToIndonesianSpeech('$\\cos(\\alpha) = \\frac{3}{7}$');
  assert.equal(trig, 'kosinus(alfa) sama dengan 3 per 7');
});
