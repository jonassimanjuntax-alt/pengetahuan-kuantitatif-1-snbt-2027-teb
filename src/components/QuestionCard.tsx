import { BookOpen, Check, ChevronDown, ChevronUp, Target, Zap } from 'lucide-react';
import { useState } from 'react';
import type { QuestionItem } from '../types/exam';
import { buildExplanationNarration, buildQuestionNarration } from '../utils/speechText';
import { MathText } from './MathText';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  selectedAnswer: string;
  onSelectAnswer: (questionNumber: number, answer: string) => void;
  /** Optional shared stimulus text passed so narration on an individual card can stay complete */
  sharedStimulusSpokenText?: string;
  /** If true, highlights correct/wrong state (only in post-submission review) */
  reviewMode?: boolean;
  /** Default open state for explanation panel */
  defaultExplanationOpen?: boolean;
}

const QUESTION_TYPE_LABELS: Record<QuestionItem['type'], string> = {
  multiple_choice: 'Pilihan Ganda',
  complex_choice: 'Pilihan Ganda Kompleks',
  pq_comparison: 'Perbandingan Kuantitas P & Q',
  short_answer: 'Isian Singkat',
  data_sufficiency: 'Kecukupan Data',
};

export function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  sharedStimulusSpokenText,
  reviewMode = false,
  defaultExplanationOpen = false,
}: QuestionCardProps) {
  const [explanationOpen, setExplanationOpen] = useState(defaultExplanationOpen);
  const [imgError, setImgError] = useState(false);

  const isAnswered = selectedAnswer.trim().length > 0;
  const questionNarrationText = buildQuestionNarration(question, sharedStimulusSpokenText);
  const explanationNarrationText = buildExplanationNarration(question);

  return (
    <article
      id={`soal-${question.number}`}
      className="energy-frame scroll-mt-24"
    >
      <div className="energy-frame-inner p-5 sm:p-7 lg:p-8 math-prose-light">
        {/* Top quiet metadata row — zero pills */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3
              className="text-xl sm:text-2xl font-bold text-[#07142b] tabular-nums"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Soal {question.number}
            </h3>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-xs sm:text-sm font-medium text-slate-600">
              {QUESTION_TYPE_LABELS[question.type]}
            </span>
          </div>

          <span
            className={`text-xs font-semibold tracking-wide ${
              isAnswered ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            {isAnswered ? 'Sudah dijawab' : 'Belum dijawab'}
          </span>
        </div>

        {/* Question prompt */}
        <div className="text-base sm:text-[17px] lg:text-lg leading-[1.7] text-slate-900">
          <MathText text={question.prompt} />
        </div>

        {/* Individual PDF stimulus image (e.g., Soal 4) */}
        {question.stimulusImage && (
          <figure className="my-6 flex flex-col items-center">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm max-w-full">
              {!imgError ? (
                <img
                  src={question.stimulusImage.src}
                  alt={question.stimulusImage.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`w-full h-auto mx-auto block ${question.stimulusImage.maxWidthClass ?? 'max-w-sm'}`}
                />
              ) : (
                <div className="w-64 h-44 flex items-center justify-center bg-slate-100 rounded-lg text-center p-4 text-sm text-slate-600">
                  {question.stimulusImage.alt}
                </div>
              )}
            </div>
            {question.stimulusImage.caption && (
              <figcaption className="mt-2 text-xs text-slate-500 text-center">
                {question.stimulusImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Statements list (1)-(4) or (1)-(2) */}
        {question.statements && question.statements.length > 0 && (
          <div className="my-5 rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
            {question.statements.map((stmt) => (
              <div
                key={stmt.label}
                className="flex items-start gap-3 text-base sm:text-[17px] text-slate-900"
              >
                <span className="font-semibold text-[#0052cc] shrink-0 tabular-nums min-w-[2rem]">
                  {stmt.label}
                </span>
                <div className="flex-1 leading-relaxed">
                  <MathText text={stmt.content} />
                </div>
              </div>
            ))}
          </div>
        )}

        {question.promptAfterStatements && (
          <div className="mt-4 mb-5 text-base sm:text-[17px] leading-relaxed text-slate-900">
            <MathText text={question.promptAfterStatements} />
          </div>
        )}

        {/* P & Q Comparison Table */}
        {question.pqTable && (
          <div className="my-6 overflow-x-auto">
            <table className="w-full max-w-md mx-auto border-collapse rounded-xl overflow-hidden border border-slate-300 text-center tabular-nums">
              <thead>
                <tr className="bg-[#07142b] text-white">
                  <th className="py-3 px-6 text-base font-bold border-r border-slate-600 w-1/2">
                    {question.pqTable.pHeader}
                  </th>
                  <th className="py-3 px-6 text-base font-bold w-1/2">
                    {question.pqTable.qHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white text-slate-900">
                  <td className="py-5 px-4 text-lg border-r border-slate-300 align-middle">
                    <MathText text={question.pqTable.pValue} />
                  </td>
                  <td className="py-5 px-4 text-lg align-middle">
                    <MathText text={question.pqTable.qValue} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Question Narrator Controls */}
        <div className="my-5 py-3 px-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <NarratorBar
            text={questionNarrationText}
            lang={question.lang}
            label={`Bacakan Soal ${question.number}`}
            contextKey={`q-${question.number}`}
          />
        </div>

        {/* Answer Area: Multiple Choice / Complex / PQ / Data Sufficiency */}
        {question.options && question.options.length > 0 && (
          <fieldset className="mt-5 space-y-2.5">
            <legend className="sr-only">Pilihan jawaban untuk Soal {question.number}</legend>
            {question.options.map((opt) => {
              const isSelected = selectedAnswer.toUpperCase() === opt.label;
              const isCorrectOption = opt.label === question.correctAnswer.toUpperCase();

              let styleClass =
                'border-slate-200 bg-white hover:border-[#0066ff]/60 hover:bg-blue-50/40 text-slate-900';

              if (reviewMode) {
                if (isCorrectOption) {
                  styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500/40';
                } else if (isSelected && !isCorrectOption) {
                  styleClass = 'border-red-400 bg-red-50 text-red-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50/70 text-slate-600';
                }
              } else if (isSelected) {
                styleClass =
                  'border-[#0066ff] bg-blue-50 text-[#07142b] ring-2 ring-[#0066ff]/25 shadow-sm';
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={reviewMode}
                  aria-pressed={isSelected}
                  onClick={() => onSelectAnswer(question.number, opt.label)}
                  className={`w-full min-h-[48px] flex items-center gap-3.5 px-4 py-3 rounded-xl border text-left transition-all duration-150 ${
                    reviewMode ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                      reviewMode && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : reviewMode && isSelected && !isCorrectOption
                        ? 'bg-red-600 text-white'
                        : isSelected
                        ? 'bg-[#0066ff] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </span>

                  <span className="flex-1 text-base leading-snug">
                    <MathText text={opt.content} />
                  </span>

                  {!reviewMode && isSelected && (
                    <Check className="w-5 h-5 text-[#0066ff] shrink-0" aria-label="Dipilih" />
                  )}
                  {reviewMode && isCorrectOption && (
                    <span className="text-xs font-semibold text-emerald-700 shrink-0 whitespace-nowrap">
                      Kunci Benar
                    </span>
                  )}
                  {reviewMode && isSelected && !isCorrectOption && (
                    <span className="text-xs font-semibold text-red-700 shrink-0 whitespace-nowrap">
                      Jawaban Anda
                    </span>
                  )}
                </button>
              );
            })}
          </fieldset>
        )}

        {/* Answer Area: Short Answer (No. 18) */}
        {question.type === 'short_answer' && (
          <div className="mt-5 p-5 rounded-xl bg-slate-50 border border-slate-200">
            <label
              htmlFor={`input-soal-${question.number}`}
              className="block text-sm font-semibold text-slate-800 mb-2"
            >
              Masukkan jawaban Anda {question.inputHint && <span className="font-normal text-slate-600">{question.inputHint}</span>}
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`input-soal-${question.number}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                disabled={reviewMode}
                value={selectedAnswer}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, '');
                  onSelectAnswer(question.number, raw);
                }}
                placeholder="Contoh: 12"
                className="w-full sm:w-56 px-4 py-3 rounded-xl border border-slate-300 bg-white text-lg font-semibold text-slate-900 tabular-nums focus:border-[#0066ff] focus:ring-2 focus:ring-[#0066ff]/20"
              />
              {reviewMode && (
                <div className="text-sm font-medium text-slate-700">
                  Kunci jawaban:{' '}
                  <span className="font-bold text-emerald-700 tabular-nums">
                    {question.correctAnswer}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mandatory BUKA PEMBAHASAN button placed right after options/input */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <button
            type="button"
            aria-expanded={explanationOpen}
            onClick={() => setExplanationOpen((prev) => !prev)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#07142b] hover:bg-[#0d2144] text-cyan-300 font-bold text-sm tracking-wide transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{explanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
            {explanationOpen ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {/* Explanation Panel — strictly hidden until opened */}
          {explanationOpen && (
            <section
              aria-label={`Pembahasan Soal ${question.number}`}
              className="mt-5 rounded-2xl border border-blue-200 bg-gradient-to-b from-slate-50 to-white overflow-hidden animate-panel-reveal"
            >
              {/* Explanation Narrator */}
              <div className="px-5 py-3.5 bg-blue-50/70 border-b border-blue-100">
                <NarratorBar
                  text={explanationNarrationText}
                  lang={question.lang}
                  label={`Narator Pembahasan ${question.number}`}
                  compact
                  contextKey={`exp-${question.number}-${explanationOpen}`}
                />
              </div>

              <div className="p-5 sm:p-6 space-y-6 text-slate-800">
                {/* 1. PEMBAHASAN FORMAL */}
                <div>
                  <h4
                    className="flex items-center gap-2 text-base sm:text-lg font-bold text-[#07142b] mb-3"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <BookOpen className="w-5 h-5 text-[#0066ff]" aria-hidden="true" />
                    <span>1. PEMBAHASAN FORMAL</span>
                  </h4>

                  <div className="space-y-3 text-sm sm:text-base leading-relaxed">
                    <p>
                      <strong className="text-slate-900">Konsep Utama: </strong>
                      <MathText text={question.explanation.formal.concept} />
                    </p>

                    {question.explanation.formal.known.length > 0 && (
                      <div>
                        <strong className="text-slate-900 block mb-1">Diketahui:</strong>
                        <ul className="list-disc pl-5 space-y-1">
                          {question.explanation.formal.known.map((item, idx) => (
                            <li key={idx}>
                              <MathText text={item} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <p>
                      <strong className="text-slate-900">Ditanyakan: </strong>
                      <MathText text={question.explanation.formal.asked} />
                    </p>

                    {question.explanation.formal.formula && (
                      <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                        <strong className="text-xs font-semibold text-slate-500 block mb-1">
                          Rumus / Prinsip Relevan
                        </strong>
                        <MathText text={question.explanation.formal.formula} />
                      </div>
                    )}

                    <div>
                      <strong className="text-slate-900 block mb-1.5">Langkah Penyelesaian:</strong>
                      <ol className="space-y-2 list-decimal pl-5">
                        {question.explanation.formal.steps.map((step, idx) => (
                          <li key={idx} className="leading-relaxed">
                            <MathText text={step} />
                          </li>
                        ))}
                      </ol>
                    </div>

                    <p className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                      <strong>Mengapa jawaban ini benar: </strong>
                      <MathText text={question.explanation.formal.whyCorrect} />
                    </p>

                    {question.explanation.formal.whyOthersWrong &&
                      question.explanation.formal.whyOthersWrong.length > 0 && (
                        <div>
                          <strong className="text-slate-900 block mb-1">Catatan Pilihan Lain:</strong>
                          <ul className="list-disc pl-5 space-y-1 text-slate-700">
                            {question.explanation.formal.whyOthersWrong.map((note, idx) => (
                              <li key={idx}>
                                <MathText text={note} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* 2. PEMBAHASAN CARA CEPAT */}
                <div>
                  <h4
                    className="flex items-center gap-2 text-base sm:text-lg font-bold text-[#07142b] mb-3"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <Zap className="w-5 h-5 text-amber-500" aria-hidden="true" />
                    <span>2. PEMBAHASAN CARA CEPAT</span>
                  </h4>

                  <div className="p-4 sm:p-5 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-3 text-sm sm:text-base">
                    <p className="font-bold text-[#0044b3]">
                      Strategi: {question.explanation.fastTrack.strategyTitle}
                    </p>
                    <ol className="list-decimal pl-5 space-y-1.5 text-slate-900">
                      {question.explanation.fastTrack.steps.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          <MathText text={step} />
                        </li>
                      ))}
                    </ol>
                    <p className="pt-2 border-t border-blue-200/70 text-slate-700 text-sm">
                      <strong className="text-[#07142b]">Tips SNBT: </strong>
                      <MathText text={question.explanation.fastTrack.snbtTip} />
                    </p>
                  </div>
                </div>

                {/* 3. KESIMPULAN */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#07142b] text-white">
                  <h4
                    className="flex items-center gap-2 text-sm sm:text-base font-bold text-cyan-300 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <Target className="w-4 h-4" aria-hidden="true" />
                    <span>3. KESIMPULAN</span>
                  </h4>
                  <p className="text-lg sm:text-xl font-bold text-white mb-1.5">
                    Jawaban Akhir: {question.explanation.conclusion.answerLabel}
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {question.explanation.conclusion.reminder}
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
