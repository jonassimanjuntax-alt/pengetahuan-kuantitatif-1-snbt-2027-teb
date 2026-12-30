import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface NarratorBarProps {
  text: string;
  lang?: 'id' | 'en';
  label?: string;
  compact?: boolean;
  /** Unique key that resets narration smoothly when slide/question changes */
  contextKey: string;
}

type SpeechStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

function pickPreferredVoice(targetLang: 'id' | 'en'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = targetLang === 'id' ? 'id' : 'en';
  const exactMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (exactMatches.length > 0) {
    const natural = exactMatches.find((v) =>
      /google|microsoft|gad|damayanti|andika|natural|neural/i.test(v.name)
    );
    return natural ?? exactMatches[0];
  }
  return null;
}

export function NarratorBar({
  text,
  lang = 'id',
  label = 'Narator Suara',
  compact = false,
  contextKey,
}: NarratorBarProps) {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<SpeechStatus>(isSupported ? 'idle' : 'unsupported');
  const activeIdRef = useRef(0);

  const stopSpeech = useCallback(() => {
    if (!isSupported) return;
    activeIdRef.current += 1;
    window.speechSynthesis.cancel();
    setStatus('idle');
  }, [isSupported]);

  // Stop speech when context changes or component unmounts
  useEffect(() => {
    stopSpeech();
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [contextKey, isSupported, stopSpeech]);

  const handlePlay = () => {
    if (!isSupported) return;
    const cleanText = text.replace(/\s+/g, ' ').trim();
    if (!cleanText) return;

    window.speechSynthesis.cancel();
    const runId = ++activeIdRef.current;

    // Split long narration cleanly by sentence boundaries so browser engines never stall
    const sentences = cleanText.match(/[^.!?]+[.!?]*/g) ?? [cleanText];
    const chunks = sentences.map((s) => s.trim()).filter(Boolean);
    const voice = pickPreferredVoice(lang);

    let index = 0;
    setStatus('playing');

    const speakNext = () => {
      if (activeIdRef.current !== runId) return;
      if (index >= chunks.length) {
        setStatus('idle');
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = lang === 'id' ? 'id-ID' : 'en-US';
      utterance.rate = 0.96;
      utterance.pitch = 1.0;
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        if (activeIdRef.current !== runId) return;
        index += 1;
        speakNext();
      };
      utterance.onerror = () => {
        if (activeIdRef.current !== runId) return;
        setStatus('idle');
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  };

  const handlePause = () => {
    if (!isSupported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    if (!isSupported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  if (status === 'unsupported') {
    return null;
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? 'text-xs' : 'text-sm'
      }`}
      aria-label={label}
    >
      <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 mr-1 whitespace-nowrap shrink-0">
        <Volume2 className="w-4 h-4 text-[#0066ff]" aria-hidden="true" />
        <span>{label}</span>
      </span>

      {status === 'idle' && (
        <button
          type="button"
          onClick={handlePlay}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0066ff] hover:bg-[#0052cc] text-white font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          <span>PUTAR NARASI</span>
        </button>
      )}

      {status === 'playing' && (
        <button
          type="button"
          onClick={handlePause}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          <span>JEDA</span>
        </button>
      )}

      {status === 'paused' && (
        <button
          type="button"
          onClick={handleResume}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          <span>LANJUTKAN</span>
        </button>
      )}

      {(status === 'playing' || status === 'paused') && (
        <button
          type="button"
          onClick={stopSpeech}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Square className="w-3 h-3 fill-current" aria-hidden="true" />
          <span>HENTIKAN</span>
        </button>
      )}

      {status === 'playing' && (
        <span className="text-xs font-medium text-[#0066ff] whitespace-nowrap shrink-0">
          Sedang membacakan...
        </span>
      )}
      {status === 'paused' && (
        <span className="text-xs font-medium text-amber-700 whitespace-nowrap shrink-0">
          Dijeda
        </span>
      )}
    </div>
  );
}
