import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { playFestiveChime } from '../utils/audio';

interface SpeakingTimerProps {
  muted: boolean;
}

const PRESETS = [
  { label: '30s Prep', seconds: 30 },
  { label: '60s Speak', seconds: 60 },
  { label: '2m Dialogue', seconds: 120 },
  { label: '3m Practice', seconds: 180 },
  { label: '5m Extended', seconds: 300 },
];

export const SpeakingTimer: React.FC<SpeakingTimerProps> = ({ muted }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(60);
  const [remaining, setRemaining] = useState<number>(60);
  const [running, setRunning] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playFestiveChime('stamp', muted);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running, muted]);

  const selectPreset = (seconds: number) => {
    setRunning(false);
    setHasStarted(false);
    setSelectedPreset(seconds);
    setRemaining(seconds);
  };

  const handleStartOrResume = () => {
    if (remaining === 0) {
      setRemaining(selectedPreset);
    }
    setHasStarted(true);
    setRunning(true);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const progressPct = Math.round(((selectedPreset - remaining) / selectedPreset) * 100);

  return (
    <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-5 sm:p-6 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <div
          className={`w-20 h-16 rounded-2xl border flex flex-col items-center justify-center shrink-0 tabular-nums transition ${
            remaining === 0
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : running
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-[#EAF5FF] border-sky-200 text-sky-950'
          }`}
        >
          <span className="font-display text-2xl font-bold leading-none">{formatted}</span>
          <span className="text-[11px] font-bold uppercase tracking-wider mt-1 opacity-80">
            {remaining === 0 ? 'Done' : running ? 'Live' : hasStarted ? 'Paused' : 'Ready'}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs sm:text-sm font-bold text-sky-800 flex items-center gap-1.5">
            <Timer className="w-4 h-4" />
            Flight-Deck Speaking Timer
          </p>
          <p className="text-sm text-slate-600 mt-0.5">
            {remaining === 0
              ? 'Time is up! Wrap up your sentence and swap feedback.'
              : 'Pick a speaking duration and press Start when both partners are ready.'}
          </p>
          <div className="w-full max-w-sm h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div
              className={`h-full transition-all duration-300 ${
                remaining === 0 ? 'bg-emerald-500' : 'bg-sky-600'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.seconds}
              type="button"
              onClick={() => selectPreset(p.seconds)}
              className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer whitespace-nowrap min-h-[40px] ${
                selectedPreset === p.seconds
                  ? 'bg-sky-700 border-sky-800 text-white'
                  : 'bg-[#FAF7F0] border-[#E5DCCB] text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!running ? (
            <button
              type="button"
              onClick={handleStartOrResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer shadow-xs whitespace-nowrap min-h-[42px]"
            >
              <Play className="w-4 h-4" />
              {hasStarted && remaining > 0 ? 'Continue' : 'Start'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold cursor-pointer shadow-xs whitespace-nowrap min-h-[42px]"
            >
              <Pause className="w-4 h-4" />
              Pause
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setHasStarted(false);
              setRemaining(selectedPreset);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-sm font-bold cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>
    </section>
  );
};
