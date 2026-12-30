import { CheckCircle2, Circle, Layers, X } from 'lucide-react';
import { useEffect } from 'react';
import type { AnswersMap, SlideGroup } from '../types/exam';
import { isQuestionAnswered } from '../utils/irtScoring';

interface NavigatorModalProps {
  open: boolean;
  slides: SlideGroup[];
  currentSlideIndex: number;
  answers: AnswersMap;
  onSelectSlide: (slideIndex: number, focusQuestionNumber?: number) => void;
  onClose: () => void;
}

export function NavigatorModal({
  open,
  slides,
  currentSlideIndex,
  answers,
  onSelectSlide,
  onClose,
}: NavigatorModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const totalQuestions = slides.reduce((sum, s) => sum + s.questions.length, 0);
  const answeredTotal = slides.reduce(
    (sum, s) => sum + s.questions.filter((q) => isQuestionAnswered(answers[q.number])).length,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nav-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden animate-panel-reveal">
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <h3
              id="nav-modal-title"
              className="text-lg font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              DAFTAR NOMOR SOAL
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
              {answeredTotal} dari {totalQuestions} soal terjawab · {slides.length} slide kelompok
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar nomor soal"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 px-6 py-3 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            Sudah dijawab
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Circle className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            Belum dijawab
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0066ff]" aria-hidden="true" />
            Stimulus bersama
          </span>
        </div>

        {/* Question map grouped by slide */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {slides.map((slide, idx) => {
              const isGrouped = slide.questions.length > 1;
              const isCurrent = idx === currentSlideIndex;
              const groupAnswered = slide.questions.filter((q) =>
                isQuestionAnswered(answers[q.number])
              ).length;

              if (!isGrouped) {
                const q = slide.questions[0];
                const answered = isQuestionAnswered(answers[q.number]);
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx, q.number);
                      onClose();
                    }}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'border-[#0066ff] bg-blue-50 ring-2 ring-[#0066ff]/20'
                        : answered
                        ? 'border-emerald-200 bg-emerald-50/60 hover:bg-emerald-50'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm tabular-nums shrink-0 ${
                          isCurrent
                            ? 'bg-[#0066ff] text-white'
                            : answered
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {q.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          Soal {q.number}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{q.topic}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-medium">
                      {answered ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-label="Sudah dijawab" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300" aria-label="Belum dijawab" />
                      )}
                    </span>
                  </button>
                );
              }

              return (
                <div
                  key={slide.id}
                  className={`sm:col-span-2 p-4 rounded-xl border transition-all ${
                    isCurrent
                      ? 'border-[#0066ff] bg-blue-50/70 ring-2 ring-[#0066ff]/20'
                      : 'border-blue-200/80 bg-slate-50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#0066ff]" aria-hidden="true" />
                      <span className="text-sm font-bold text-slate-900">{slide.title}</span>
                      <span className="text-xs text-slate-500">· Stimulus bersama</span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 tabular-nums">
                      {groupAnswered}/{slide.questions.length} terjawab
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {slide.questions.map((q) => {
                      const answered = isQuestionAnswered(answers[q.number]);
                      return (
                        <button
                          key={q.number}
                          type="button"
                          onClick={() => {
                            onSelectSlide(idx, q.number);
                            onClose();
                          }}
                          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                            answered
                              ? 'border-emerald-300 bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-[#0066ff] hover:text-[#0066ff]'
                          }`}
                        >
                          <span>No. {q.number}</span>
                          {answered && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
