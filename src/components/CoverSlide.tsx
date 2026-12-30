import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';

interface CoverSlideProps {
  totalQuestions: number;
  totalSlides: number;
  answeredCount: number;
  hasSavedProgress: boolean;
  isFullscreen: boolean;
  onStart: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export function CoverSlide({
  totalQuestions,
  totalSlides,
  answeredCount,
  hasSavedProgress,
  isFullscreen,
  onStart,
  onToggleFullscreen,
  onRequestReset,
}: CoverSlideProps) {
  return (
    <div className="min-h-screen w-full bg-blueprint-fine relative overflow-hidden flex flex-col justify-between">
      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 bg-blueprint-grid pointer-events-none opacity-80" />

      {/* Mechanical precision SVG curves in background (pure abstract lines, never confusing with stimuli) */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="elecLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066ff" stopOpacity="0" />
            <stop offset="45%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="1180" cy="180" r="320" fill="none" stroke="url(#elecLine)" strokeWidth="1.2" />
        <circle cx="1180" cy="180" r="240" fill="none" stroke="#0066ff" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="220" cy="760" r="280" fill="none" stroke="url(#elecLine)" strokeWidth="1.2" />
        <line x1="0" y1="680" x2="1440" y2="220" stroke="url(#elecLine)" strokeWidth="0.9" opacity="0.5" />
      </svg>

      {/* Slim top utility bar */}
      <header className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-5 border-b border-cyan-400/15">
        <div
          className="text-sm sm:text-base font-semibold tracking-wide text-cyan-300 whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          SNBT 2027
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasSavedProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>RESET PROGRES</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-cyan-400/30 bg-white/5 hover:bg-cyan-400/15 text-cyan-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isFullscreen ? 'KELUAR FULLSCREEN' : 'FULLSCREEN'}</span>
          </button>
        </div>
      </header>

      {/* Center hero lockup */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 lg:px-12 py-12">
        <div className="w-full max-w-4xl">
          <div className="energy-frame energy-frame-subtle">
            <div className="energy-frame-navy-inner px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20 text-center">
              <p
                className="text-xs sm:text-sm font-medium tracking-[0.22em] text-cyan-300 mb-5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LATIHAN DAN SIMULASI TRY OUT SNBT 2027
              </p>

              <h1
                className="font-bold tracking-tight text-white leading-[1.08] mb-3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 5.2vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                PENGETAHUAN KUANTITATIF
              </h1>

              <h2
                className="font-extrabold tracking-tight leading-[1.12] bg-gradient-to-r from-[#38bdf8] via-[#00d4ff] to-[#60a5fa] bg-clip-text text-transparent mb-8"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.65rem, 4.1vw, 3.1rem)',
                  textWrap: 'balance',
                }}
              >
                GACOR MISTER JONAS 1
              </h2>

              {/* Unboxed quiet metadata line */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm sm:text-base text-slate-300 mb-10 tabular-nums">
                <span>{totalQuestions} Soal Asli PDF</span>
                <span aria-hidden="true" className="text-cyan-400/60">·</span>
                <span>{totalSlides} Slide Terkelompok</span>
                <span aria-hidden="true" className="text-cyan-400/60">·</span>
                <span>Estimasi Skor IRT 200–800</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onStart}
                  className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl bg-gradient-to-r from-[#0066ff] to-[#00b4ff] hover:from-[#1a75ff] hover:to-[#22c8ff] text-white font-bold text-base sm:text-lg tracking-wide shadow-[0_14px_40px_-10px_rgba(0,180,255,0.65)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <span>{hasSavedProgress && answeredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>

              {hasSavedProgress && answeredCount > 0 && (
                <p className="mt-5 text-sm text-cyan-200/90 tabular-nums">
                  Progres tersimpan: {answeredCount} dari {totalQuestions} soal sudah dijawab.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Quiet footer motivation */}
      <footer className="relative z-10 px-5 sm:px-8 lg:px-12 py-4 border-t border-cyan-400/15 text-center">
        <p className="text-xs sm:text-sm text-slate-300/90">
          Target PTN 2027 dimulai dari satu soal yang dikerjakan dengan fokus hari ini.
        </p>
      </footer>
    </div>
  );
}
