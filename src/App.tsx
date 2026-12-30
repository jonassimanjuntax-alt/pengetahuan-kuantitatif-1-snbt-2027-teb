import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Layers,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverSlide } from './components/CoverSlide';
import { MathText } from './components/MathText';
import { NarratorBar } from './components/NarratorBar';
import { NavigatorModal } from './components/NavigatorModal';
import { QuestionCard } from './components/QuestionCard';
import { ResultsView } from './components/ResultsView';
import { ALL_QUESTIONS, EXAM_SLIDES } from './data/questions';
import type { PersistedExamState } from './types/exam';
import { isQuestionAnswered } from './utils/irtScoring';
import { buildSlideNarration } from './utils/speechText';
import { clearExamState, DEFAULT_EXAM_STATE, loadExamState, saveExamState } from './utils/storage';

function shouldAutostartFromQuery(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const maxSlideIndex = EXAM_SLIDES.length - 1;

  const [state, setState] = useState<PersistedExamState>(() => {
    const loaded = loadExamState(maxSlideIndex);
    if (shouldAutostartFromQuery() && !loaded.started) {
      return { ...loaded, started: true };
    }
    return loaded;
  });

  const [navModalOpen, setNavModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stimulusImgError, setStimulusImgError] = useState(false);

  // Auto-save progress to localStorage whenever state changes
  useEffect(() => {
    saveExamState(state);
  }, [state]);

  // Sync Fullscreen API state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore browser fullscreen restrictions gracefully
    }
  }, []);

  const answeredCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => isQuestionAnswered(state.answers[q.number])).length,
    [state.answers]
  );

  const unansweredCount = ALL_QUESTIONS.length - answeredCount;
  const currentSlide = EXAM_SLIDES[state.currentSlideIndex] ?? EXAM_SLIDES[0];
  const progressPercent = Math.round((answeredCount / ALL_QUESTIONS.length) * 100);

  // Reset image error state when changing slide
  useEffect(() => {
    setStimulusImgError(false);
  }, [state.currentSlideIndex]);

  const handleStart = useCallback(() => {
    setState((prev) => ({ ...prev, started: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectAnswer = useCallback((questionNumber: number, answer: string) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionNumber]: answer,
      },
    }));
  }, []);

  const goToSlide = useCallback(
    (index: number, focusQuestionNumber?: number) => {
      const clamped = Math.max(0, Math.min(maxSlideIndex, index));
      setState((prev) => ({ ...prev, currentSlideIndex: clamped, submitted: false }));

      if (focusQuestionNumber) {
        window.setTimeout(() => {
          const el = document.getElementById(`soal-${focusQuestionNumber}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [maxSlideIndex]
  );

  const handleConfirmSubmit = useCallback(() => {
    setSubmitModalOpen(false);
    setState((prev) => ({
      ...prev,
      submitted: true,
      submittedAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmReset = useCallback(() => {
    clearExamState();
    setResetModalOpen(false);
    setNavModalOpen(false);
    setSubmitModalOpen(false);
    setState(DEFAULT_EXAM_STATE);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation between slides (ignored while typing or in modals)
  useEffect(() => {
    if (!state.started || state.submitted || navModalOpen || resetModalOpen || submitModalOpen) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowRight' && state.currentSlideIndex < maxSlideIndex) {
        goToSlide(state.currentSlideIndex + 1);
      } else if (e.key === 'ArrowLeft' && state.currentSlideIndex > 0) {
        goToSlide(state.currentSlideIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    goToSlide,
    maxSlideIndex,
    navModalOpen,
    resetModalOpen,
    state.currentSlideIndex,
    state.started,
    state.submitted,
    submitModalOpen,
  ]);

  // 1. COVER SLIDE
  if (!state.started) {
    return (
      <>
        <CoverSlide
          totalQuestions={ALL_QUESTIONS.length}
          totalSlides={EXAM_SLIDES.length}
          answeredCount={answeredCount}
          hasSavedProgress={answeredCount > 0 || state.currentSlideIndex > 0}
          isFullscreen={isFullscreen}
          onStart={handleStart}
          onToggleFullscreen={toggleFullscreen}
          onRequestReset={() => setResetModalOpen(true)}
        />
        <ConfirmModal
          open={resetModalOpen}
          title="Konfirmasi Reset Progres"
          description="Apakah Anda yakin ingin menghapus seluruh jawaban dan mengulang latihan dari awal?"
          warningText="Peringatan: Seluruh jawaban yang tersimpan dan progres pengerjaan sebelumnya akan dihapus permanen."
          confirmLabel="YA, RESET SEMUA"
          cancelLabel="Batal"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalOpen(false)}
        />
      </>
    );
  }

  // 2. RESULTS VIEW (after submission)
  if (state.submitted) {
    return (
      <>
        <ResultsView
          questions={ALL_QUESTIONS}
          answers={state.answers}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onBackToPractice={() => setState((prev) => ({ ...prev, submitted: false }))}
          onRequestReset={() => setResetModalOpen(true)}
        />
        <ConfirmModal
          open={resetModalOpen}
          title="Konfirmasi Reset Progres"
          description="Seluruh hasil try out dan jawaban sebelumnya akan dihapus agar Anda dapat mengerjakan ulang dari soal pertama."
          warningText="Peringatan: Tindakan ini tidak dapat dibatalkan."
          confirmLabel="YA, RESET SEMUA"
          cancelLabel="Batal"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setResetModalOpen(false)}
        />
      </>
    );
  }

  const isGroupedSlide = currentSlide.questions.length > 1;
  const slideNarration = buildSlideNarration(currentSlide);

  // 3. ACTIVE PRACTICE SLIDE
  return (
    <div className="min-h-screen w-full bg-blueprint-fine flex flex-col justify-between">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-[#051024] border-b border-cyan-400/20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => setState((prev) => ({ ...prev, started: false }))}
            className="text-left font-bold text-sm sm:text-base text-white hover:text-cyan-300 transition-colors truncate whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
            title="Kembali ke Cover"
          >
            PK GACOR MISTER JONAS 1
          </button>

          {/* Zone 2: Clean progress readout */}
          <div className="hidden md:flex items-center gap-3 text-xs sm:text-sm text-slate-300 tabular-nums shrink-0">
            <span className="font-semibold text-cyan-300">
              Slide {state.currentSlideIndex + 1}/{EXAM_SLIDES.length}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>
              Terjawab <strong className="text-white">{answeredCount}/{ALL_QUESTIONS.length}</strong>
            </span>
            <div className="w-24 h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0066ff] to-[#00d4ff] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Zone 3: Essential utility buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setNavModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4 text-cyan-300" aria-hidden="true" />
              <span className="hidden sm:inline">DAFTAR NOMOR</span>
            </button>

            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Reset progres"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">RESET PROGRES</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyan-400/30 bg-white/5 hover:bg-cyan-400/15 text-cyan-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{isFullscreen ? 'KELUAR' : 'FULLSCREEN'}</span>
            </button>
          </div>
        </div>

        {/* Thin progress strip on mobile */}
        <div className="md:hidden h-1 w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-[#0066ff] to-[#00d4ff] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Slide Context Strip (quiet, unboxed) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1
              className="text-xl sm:text-2xl lg:text-3xl font-bold text-white flex items-center gap-2.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isGroupedSlide && <Layers className="w-6 h-6 text-cyan-400 shrink-0" aria-hidden="true" />}
              <span>{currentSlide.title}</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 tabular-nums">
              {currentSlide.pdfPageLabel}
              <span aria-hidden="true" className="mx-2 text-slate-500">{' · '}</span>
              {isGroupedSlide
                ? `Kelompok ${currentSlide.questions.length} soal dengan stimulus bersama`
                : 'Soal mandiri'}
              <span aria-hidden="true" className="mx-2 text-slate-500 md:hidden">{' · '}</span>
              <span className="md:hidden">
                Terjawab {answeredCount}/{ALL_QUESTIONS.length}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSubmitModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-md"
          >
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>SELESAI / KUMPULKAN</span>
          </button>
        </div>

        {/* If GROUPED SLIDE: Split sticky stimulus on left + all related questions on right */}
        {isGroupedSlide && currentSlide.sharedStimulus ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Persistent Shared Stimulus Column */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="energy-frame energy-frame-subtle">
                <div className="energy-frame-inner p-5 sm:p-7 math-prose-light">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
                    <h2
                      className="text-base sm:text-lg font-bold text-[#0044b3]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Stimulus Bersama ({currentSlide.navLabel})
                    </h2>
                    <span className="text-xs font-medium text-slate-500">
                      Tetap terlihat
                    </span>
                  </div>

                  <div className="text-base sm:text-[17px] leading-[1.7] text-slate-900">
                    <MathText text={currentSlide.sharedStimulus.text} />
                  </div>

                  {currentSlide.sharedStimulus.image && (
                    <figure className="mt-5 flex flex-col items-center">
                      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm max-w-full">
                        {!stimulusImgError ? (
                          <img
                            src={currentSlide.sharedStimulus.image.src}
                            alt={currentSlide.sharedStimulus.image.alt}
                            referrerPolicy="no-referrer"
                            onError={() => setStimulusImgError(true)}
                            className={`w-full h-auto mx-auto block ${
                              currentSlide.sharedStimulus.image.maxWidthClass ?? 'max-w-[280px]'
                            }`}
                          />
                        ) : (
                          <div className="w-60 h-52 flex items-center justify-center bg-slate-100 rounded-lg text-center p-4 text-sm text-slate-600">
                            {currentSlide.sharedStimulus.image.alt}
                          </div>
                        )}
                      </div>
                      {currentSlide.sharedStimulus.image.caption && (
                        <figcaption className="mt-2 text-xs text-slate-500 text-center">
                          {currentSlide.sharedStimulus.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* Quick jump within group */}
                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Loncat ke soal dalam kelompok ini:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentSlide.questions.map((q) => {
                        const done = isQuestionAnswered(state.answers[q.number]);
                        return (
                          <button
                            key={q.number}
                            type="button"
                            onClick={() => {
                              const el = document.getElementById(`soal-${q.number}`);
                              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                              done
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-[#0066ff] hover:text-[#0066ff]'
                            }`}
                          >
                            Soal {q.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full group narrator */}
                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <NarratorBar
                      text={slideNarration}
                      lang="id"
                      label={`Bacakan Kelompok ${currentSlide.navLabel}`}
                      compact
                      contextKey={`slide-${currentSlide.id}`}
                    />
                  </div>
                </div>
              </div>
            </aside>

            {/* All Related Questions Column */}
            <div className="lg:col-span-7 space-y-6">
              {currentSlide.questions.map((q) => (
                <QuestionCard
                  key={q.number}
                  question={q}
                  selectedAnswer={state.answers[q.number] ?? ''}
                  onSelectAnswer={handleSelectAnswer}
                  sharedStimulusSpokenText={currentSlide.sharedStimulus?.spokenText}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Single Question Slide */
          <div className="max-w-4xl mx-auto">
            {currentSlide.questions.map((q) => (
              <QuestionCard
                key={q.number}
                question={q}
                selectedAnswer={state.answers[q.number] ?? ''}
                onSelectAnswer={handleSelectAnswer}
              />
            ))}
          </div>
        )}

        {/* Bottom Navigation Bar */}
        <nav
          aria-label="Navigasi antar slide soal"
          className="mt-8 pt-6 border-t border-cyan-400/15 flex flex-wrap items-center justify-between gap-3"
        >
          <button
            type="button"
            disabled={state.currentSlideIndex === 0}
            onClick={() => goToSlide(state.currentSlideIndex - 1)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-40 disabled:pointer-events-none text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>SOAL SEBELUMNYA</span>
          </button>

          <button
            type="button"
            onClick={() => setNavModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-cyan-400/35 bg-white/5 hover:bg-cyan-400/15 text-cyan-200 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>DAFTAR NOMOR SOAL</span>
          </button>

          {state.currentSlideIndex < maxSlideIndex ? (
            <button
              type="button"
              onClick={() => goToSlide(state.currentSlideIndex + 1)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0066ff] to-[#00b4ff] hover:from-[#1a75ff] hover:to-[#22c8ff] text-white text-sm font-bold shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>SOAL BERIKUTNYA</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
              <span>SELESAI / KUMPULKAN</span>
            </button>
          )}
        </nav>
      </main>

      {/* Unique Motivation Footer per Slide */}
      <footer className="px-4 sm:px-8 py-4 border-t border-cyan-400/15 bg-[#051024]/95 text-center">
        <p className="text-xs sm:text-sm text-cyan-200/95 font-medium max-w-4xl mx-auto">
          &ldquo;{currentSlide.motivation}&rdquo;
        </p>
      </footer>

      {/* Modals */}
      <NavigatorModal
        open={navModalOpen}
        slides={EXAM_SLIDES}
        currentSlideIndex={state.currentSlideIndex}
        answers={state.answers}
        onSelectSlide={goToSlide}
        onClose={() => setNavModalOpen(false)}
      />

      <ConfirmModal
        open={submitModalOpen}
        title="Kumpulkan Try Out?"
        description={`Anda telah menjawab ${answeredCount} dari ${ALL_QUESTIONS.length} soal.`}
        warningText={
          unansweredCount > 0
            ? `Masih ada ${unansweredCount} soal yang belum dijawab. Soal kosong akan dihitung tidak benar pada simulasi skor IRT.`
            : 'Seluruh 20 soal sudah terjawab. Tekan tombol di bawah untuk melihat estimasi skor IRT 200–800.'
        }
        confirmLabel="YA, KUMPULKAN & LIHAT SKOR"
        cancelLabel="Kembali Mengerjakan"
        variant="primary"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setSubmitModalOpen(false)}
      />

      <ConfirmModal
        open={resetModalOpen}
        title="Konfirmasi Reset Progres"
        description="Apakah Anda yakin ingin menghapus seluruh jawaban dan mengulang latihan dari awal?"
        warningText="Peringatan: Seluruh jawaban yang tersimpan dan progres pengerjaan sebelumnya akan dihapus permanen."
        confirmLabel="YA, RESET SEMUA"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
