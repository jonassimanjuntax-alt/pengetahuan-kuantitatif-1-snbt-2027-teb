import { ArrowLeft, Award, CheckCircle2, Info, Maximize2, Minimize2, MinusCircle, RotateCcw, XCircle } from 'lucide-react';
import { useMemo } from 'react';
import type { AnswersMap, QuestionItem } from '../types/exam';
import { calculateIRTReport } from '../utils/irtScoring';
import { QuestionCard } from './QuestionCard';

interface ResultsViewProps {
  questions: QuestionItem[];
  answers: AnswersMap;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onBackToPractice: () => void;
  onRequestReset: () => void;
}

export function ResultsView({
  questions,
  answers,
  isFullscreen,
  onToggleFullscreen,
  onBackToPractice,
  onRequestReset,
}: ResultsViewProps) {
  const report = useMemo(() => calculateIRTReport(questions, answers), [questions, answers]);

  return (
    <div className="min-h-screen w-full bg-blueprint-fine flex flex-col justify-between">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#051024] border-b border-cyan-400/20 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div
            className="font-bold text-sm sm:text-base text-white truncate whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            PENGETAHUAN KUANTITATIF GACOR MISTER JONAS 1
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToPractice}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lihat Soal</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyan-400/30 bg-white/5 hover:bg-cyan-400/15 text-cyan-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isFullscreen ? 'KELUAR' : 'FULLSCREEN'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Hero Score Card */}
        <div className="energy-frame">
          <div className="energy-frame-navy-inner p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 mb-2">
                  HASIL SIMULASI TRY OUT SNBT 2027
                </p>
                <div className="flex items-baseline justify-center lg:justify-start gap-2">
                  <span
                    className="text-6xl sm:text-7xl font-extrabold text-white tabular-nums tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                    data-testid="irt-score-value"
                  >
                    {report.score}
                  </span>
                  <span className="text-lg text-slate-400 tabular-nums">/ 800</span>
                </div>
                <p className="mt-2 text-sm text-cyan-200 font-medium">
                  Estimasi Kemampuan (θ): <span className="font-mono tabular-nums">{report.theta.toFixed(2)}</span>
                </p>

                {/* Horizontal gauge 200-800 */}
                <div className="mt-5 max-w-sm mx-auto lg:mx-0">
                  <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0066ff] via-[#00d4ff] to-emerald-400 transition-all duration-500"
                      style={{ width: `${Math.max(4, ((report.score - 200) / 600) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 mt-1.5 font-mono tabular-nums">
                    <span>200</span>
                    <span>500</span>
                    <span>800</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-semibold mb-1">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>BENAR</span>
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {report.correctCount}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-red-300 text-xs font-semibold mb-1">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>SALAH</span>
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {report.wrongCount}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-slate-300 text-xs font-semibold mb-1">
                      <MinusCircle className="w-4 h-4" aria-hidden="true" />
                      <span>KOSONG</span>
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {report.blankCount}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-1.5 text-cyan-300 text-xs font-semibold mb-1">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>AKURASI</span>
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {report.accuracyPercent}%
                    </p>
                  </div>
                </div>

                {/* Evaluation block */}
                <div className="p-5 rounded-xl bg-white/5 border border-cyan-400/20 space-y-2">
                  <p className="text-sm font-bold text-cyan-300">
                    Evaluasi: {report.evaluationLevel}
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">{report.evaluationSummary}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <strong className="text-white">Saran Belajar: </strong>
                    {report.recommendation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onRequestReset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>RESET PROGRES & ULANGI</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* IRT Transparency Disclaimer */}
        <div className="p-5 rounded-2xl bg-white text-slate-800 border border-slate-200 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#0066ff] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm leading-relaxed space-y-1.5">
            <p className="font-bold text-slate-900">Catatan Metodologi & Disclaimer Skor IRT</p>
            <p>
              Skor dihitung menggunakan pendekatan <strong>Item Response Theory (IRT) model 1PL / Rasch</strong>{' '}
              (<span className="font-mono">P(θ) = 1 / (1 + e^(-(θ - bᵢ)))</span>) dengan estimasi Maximum A Posteriori (MAP)
              dan rentang skala 200–800. Model ini tidak mengarang parameter diskriminasi maupun tebakan.
            </p>
            <p className="text-slate-600">
              Skor ini adalah <strong>estimasi simulasi latihan internal</strong>, bukan skor resmi SNBT maupun hasil kalibrasi resmi panitia SNPMB.
            </p>
          </div>
        </div>

        {/* Compact Summary Table */}
        <section className="rounded-2xl bg-white text-slate-900 border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2
              className="text-lg font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Ringkasan Jawaban Seluruh 20 Soal
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left tabular-nums">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">No.</th>
                  <th className="py-3 px-4 font-semibold">Topik</th>
                  <th className="py-3 px-4 font-semibold text-center">Jawabanmu</th>
                  <th className="py-3 px-4 font-semibold text-center">Kunci</th>
                  <th className="py-3 px-4 font-semibold text-center">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Kesulitan (bᵢ)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {report.questionResults.map((res) => (
                  <tr key={res.number} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">{res.number}</td>
                    <td className="py-3 px-4 text-slate-700">{res.topic}</td>
                    <td className="py-3 px-4 text-center font-semibold">
                      {res.userAnswer || '—'}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-700">
                      {res.correctAnswer}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {res.status === 'correct' && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Benar
                        </span>
                      )}
                      {res.status === 'wrong' && (
                        <span className="inline-flex items-center gap-1 text-red-700 font-semibold">
                          <XCircle className="w-4 h-4" aria-hidden="true" /> Salah
                        </span>
                      )}
                      {res.status === 'blank' && (
                        <span className="inline-flex items-center gap-1 text-slate-500 font-semibold">
                          <MinusCircle className="w-4 h-4" aria-hidden="true" /> Kosong
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-600">
                      {res.raschDifficulty.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Question Review */}
        <section className="space-y-6">
          <h2
            className="text-xl sm:text-2xl font-bold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tinjauan Soal & Pembahasan Lengkap
          </h2>
          {questions.map((q) => (
            <QuestionCard
              key={q.number}
              question={q}
              selectedAnswer={answers[q.number] ?? ''}
              onSelectAnswer={() => undefined}
              reviewMode
            />
          ))}
        </section>
      </main>

      <footer className="px-4 sm:px-8 py-4 border-t border-cyan-400/15 text-center bg-[#051024]/90">
        <p className="text-xs sm:text-sm text-cyan-200/90">
          Satu try out bukan akhir cerita — jadikan pembahasan ini tangga menuju kampus impianmu di SNBT 2027!
        </p>
      </footer>
    </div>
  );
}
