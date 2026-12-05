import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Lightbulb,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { CefrLevel, LessonMode, MissionData } from '../types/adventure';
import { CharacterAvatar } from './CharacterAvatar';
import { playFestiveChime, speakEnglish } from '../utils/audio';

interface DialogueBuilderProps {
  mission: MissionData;
  level: CefrLevel;
  lessonMode: LessonMode;
  completedRounds: number[];
  onToggleRoundComplete: (roundNumber: number) => void;
  muted: boolean;
}

export const DialogueBuilder: React.FC<DialogueBuilderProps> = ({
  mission,
  level,
  lessonMode,
  completedRounds,
  onToggleRoundComplete,
  muted,
}) => {
  const [activeRound, setActiveRound] = useState<number>(1);
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(1);

  useEffect(() => {
    const highestCompleted = completedRounds.length > 0 ? Math.max(...completedRounds) : 0;
    const initialMax = Math.min(4, Math.max(1, highestCompleted + 1));
    setUnlockedUpTo(initialMax);
    setActiveRound(1);
  }, [mission.id]);

  const currentRoundData =
    mission.rounds.find((r) => r.roundNumber === activeRound) ?? mission.rounds[0];
  const levelContent = currentRoundData.byLevel[level];

  const labelA =
    lessonMode === 'teacher-student'
      ? `Student · ${mission.roleA.characterName}`
      : `Student A · ${mission.roleA.characterName}`;
  const labelB =
    lessonMode === 'teacher-student'
      ? `Teacher · ${mission.roleB.characterName}`
      : `Student B · ${mission.roleB.characterName}`;

  const handleSelectRound = (num: number) => {
    if (num <= unlockedUpTo || completedRounds.includes(num)) {
      setActiveRound(num);
    }
  };

  const handleUnlockNext = () => {
    if (!completedRounds.includes(activeRound)) {
      onToggleRoundComplete(activeRound);
    }
    if (activeRound < 4) {
      const next = activeRound + 1;
      setUnlockedUpTo((prev) => Math.max(prev, next));
      setActiveRound(next);
      playFestiveChime('chime', muted);
    } else {
      playFestiveChime('complete', muted);
    }
  };

  const supportModeLabel =
    level === 'A1'
      ? 'Complete Sentence Models'
      : level === 'A2'
        ? 'Sentence Starters'
        : level === 'B1'
          ? 'Speaking Prompts'
          : 'Communication Strategy';

  return (
    <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 sm:px-8 py-5 border-b border-slate-100 bg-gradient-to-r from-[#EAF5FF] via-[#FFFDF7] to-[#FFF4DC] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-sky-800 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Progressive Dialogue Builder · {level} ({supportModeLabel})
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Four-Round Speaking Adventure
          </h3>
        </div>
        <div className="text-sm font-bold text-slate-700 tabular-nums">
          {completedRounds.length} / 4 rounds practised
        </div>
      </div>

      {/* 4-Step Flight Path Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200 bg-[#FAF7F0]">
        {mission.rounds.map((round) => {
          const isDone = completedRounds.includes(round.roundNumber);
          const isUnlocked = round.roundNumber <= unlockedUpTo || isDone;
          const isActive = activeRound === round.roundNumber;

          return (
            <button
              key={round.roundNumber}
              type="button"
              onClick={() => handleSelectRound(round.roundNumber)}
              disabled={!isUnlocked}
              className={`px-5 py-4 text-left border-b-2 transition flex items-center gap-3 min-h-[64px] ${
                isActive
                  ? 'border-sky-600 bg-white text-slate-950'
                  : isUnlocked
                    ? 'border-transparent hover:bg-white/75 text-slate-700 cursor-pointer'
                    : 'border-transparent text-slate-400 cursor-not-allowed bg-slate-100/40'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Circle
                  className={`w-5 h-5 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-300'}`}
                />
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-500">Round {round.roundNumber}</p>
                <p className="text-sm font-bold truncate">{round.title}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Round Conversation Stage */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="space-y-1 max-w-3xl">
            <p className="text-xs sm:text-sm font-bold text-amber-800">
              Round {currentRoundData.roundNumber} · {currentRoundData.title}
            </p>
            <p className="text-base sm:text-lg font-semibold text-slate-900">
              {currentRoundData.objective}
            </p>
            <p className="text-sm sm:text-base text-slate-600">{levelContent.instruction}</p>
          </div>
          <button
            type="button"
            onClick={() => onToggleRoundComplete(currentRoundData.roundNumber)}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition cursor-pointer whitespace-nowrap min-h-[44px] ${
              completedRounds.includes(currentRoundData.roundNumber)
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {completedRounds.includes(currentRoundData.roundNumber)
              ? 'Round Completed'
              : 'Mark Practised'}
          </button>
        </div>

        {/* Optional A1 Ukrainian Scaffold */}
        {level === 'A1' && levelContent.ukrainianHint && (
          <div className="rounded-2xl bg-[#EAF5FF] border border-sky-200 px-5 py-3.5 text-sm sm:text-base text-sky-950 font-medium flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
            <span>{levelContent.ukrainianHint}</span>
          </div>
        )}

        {/* Dual Prompts Grid: Side A vs Side B */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-sky-200 bg-[#F4FAFF] p-5 space-y-3">
            <div className="flex items-center gap-3">
              <CharacterAvatar
                appearance={mission.roleA.appearance}
                name={mission.roleA.characterName}
                size="sm"
              />
              <p className="text-sm font-bold text-sky-950">{labelA}</p>
            </div>
            <div className="space-y-2.5">
              {levelContent.promptsA.map((line, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-sky-200/80 px-4 py-3 text-base text-slate-800 flex items-start justify-between gap-3"
                >
                  <span className="leading-relaxed">{line}</span>
                  {(level === 'A1' || level === 'A2') && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(line, muted)}
                      title="Listen to pronunciation"
                      className="shrink-0 p-2 rounded-lg text-sky-700 hover:bg-sky-50 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-[#FDF3F6] p-5 space-y-3">
            <div className="flex items-center gap-3">
              <CharacterAvatar
                appearance={mission.roleB.appearance}
                name={mission.roleB.characterName}
                size="sm"
              />
              <p className="text-sm font-bold text-rose-950">{labelB}</p>
            </div>
            <div className="space-y-2.5">
              {levelContent.promptsB.map((line, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-rose-200/80 px-4 py-3 text-base text-slate-800 flex items-start justify-between gap-3"
                >
                  <span className="leading-relaxed">{line}</span>
                  {(level === 'A1' || level === 'A2') && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(line, muted)}
                      title="Listen to pronunciation"
                      className="shrink-0 p-2 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Speaking Tip & Next Round CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-start gap-2.5 text-sm text-slate-700 bg-[#FAF7F0] rounded-2xl px-4 py-3 border border-[#E5DCCB]">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong className="text-slate-900">Speaking Tip:</strong> {levelContent.tip}
            </span>
          </div>

          <button
            type="button"
            onClick={handleUnlockNext}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold transition cursor-pointer shadow-sm whitespace-nowrap min-h-[44px]"
          >
            {activeRound < 4 ? (
              <>
                Finish Round {activeRound} & Open Round {activeRound + 1}
                <ChevronRight className="w-4 h-4" />
              </>
            ) : (
              <>
                Complete Round 4 Dialogue
                <CheckCircle2 className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
