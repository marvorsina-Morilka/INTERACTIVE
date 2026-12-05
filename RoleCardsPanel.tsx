import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  KeyRound,
  Lock,
  Target,
  Volume2,
} from 'lucide-react';
import { CefrLevel, LessonMode, MissionData, RoleCardProfile } from '../types/adventure';
import { CharacterAvatar } from './CharacterAvatar';
import { playFestiveChime, speakEnglish } from '../utils/audio';

interface RoleCardsPanelProps {
  mission: MissionData;
  lessonMode: LessonMode;
  level: CefrLevel;
  muted: boolean;
}

interface SingleRoleCardProps {
  profile: RoleCardProfile;
  side: 'A' | 'B';
  lessonMode: LessonMode;
  level: CefrLevel;
  isRevealed: boolean;
  onToggleReveal: () => void;
  muted: boolean;
}

const SingleRoleCard: React.FC<SingleRoleCardProps> = ({
  profile,
  side,
  lessonMode,
  level,
  isRevealed,
  onToggleReveal,
  muted,
}) => {
  const roleLabel =
    lessonMode === 'teacher-student' ? profile.roleTitle.ts : profile.roleTitle.pair;
  const headerTone =
    side === 'A'
      ? 'bg-gradient-to-r from-[#EAF5FF] to-[#F4FAFF] border-sky-200/80 text-sky-950'
      : 'bg-gradient-to-r from-[#FBECEF] to-[#FFF5F7] border-rose-200/80 text-rose-950';
  const btnTone =
    side === 'A'
      ? 'bg-sky-700 hover:bg-sky-800 text-white'
      : 'bg-rose-600 hover:bg-rose-700 text-white';

  return (
    <article className="rounded-3xl border border-[#E5DCCB] bg-white/95 shadow-sm overflow-hidden flex flex-col">
      {/* Character Portrait Header */}
      <div className={`px-6 py-5 border-b flex items-center justify-between gap-4 ${headerTone}`}>
        <div className="flex items-center gap-4 sm:gap-5 min-w-0">
          <CharacterAvatar appearance={profile.appearance} name={profile.characterName} size="lg" />
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-semibold opacity-75">{roleLabel}</p>
            <h4 className="font-display text-xl sm:text-2xl font-bold leading-tight truncate">
              {profile.characterName}
            </h4>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleReveal}
          className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap min-h-[42px] ${
            isRevealed
              ? 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-50'
              : `${btnTone} shadow-xs`
          }`}
        >
          {isRevealed ? (
            <>
              <EyeOff className="w-4 h-4" />
              Hide Card
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              REVEAL MY ROLE CARD
            </>
          )}
        </button>
      </div>

      {/* Card Body */}
      {!isRevealed ? (
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[260px] bg-gradient-to-b from-[#FFFDF7] to-[#FAF6EE]/60">
          <div className="w-14 h-14 rounded-2xl bg-[#F5E6C4]/70 text-amber-800 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h5 className="font-display font-bold text-slate-900 text-xl mb-2">
            Sealed Travel Role Brief
          </h5>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed mb-6">
            {lessonMode === 'pair'
              ? `Keep ${profile.characterName}’s secret objective private. Only ${roleLabel} should open this briefing card.`
              : `Open only when you are playing ${profile.characterName} so your speaking partner does not peek at your secret objective.`}
          </p>
          <button
            type="button"
            onClick={onToggleReveal}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition cursor-pointer shadow-sm whitespace-nowrap ${btnTone}`}
          >
            <Eye className="w-4 h-4" />
            REVEAL MY ROLE CARD
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-7 space-y-6 bg-white text-base text-slate-700 animate-pop-in">
          {/* Situation & Personal Goal separated by whitespace and hairline divider */}
          <div className="grid sm:grid-cols-2 gap-6 pb-5 border-b border-slate-100">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Your Situation
              </p>
              <p className="leading-relaxed text-slate-800">{profile.situation}</p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-600" />
                Personal Goal
              </p>
              <p className="leading-relaxed text-emerald-950 font-medium">{profile.personalGoal}</p>
            </div>
          </div>

          {/* Knows & Must Discover */}
          <div className="grid sm:grid-cols-2 gap-6 pb-5 border-b border-slate-100">
            <div className="space-y-2">
              <p className="text-xs font-bold text-sky-900 uppercase tracking-wide flex items-center gap-1.5">
                <Info className="w-4 h-4 text-sky-600" />
                What You Know
              </p>
              <ul className="space-y-2 text-sm sm:text-base leading-relaxed text-slate-700">
                {profile.knows.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-sky-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-indigo-900 uppercase tracking-wide flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-indigo-600" />
                What You Must Discover
              </p>
              <ul className="space-y-2 text-sm sm:text-base leading-relaxed text-slate-700">
                {profile.mustDiscover.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-indigo-600 font-bold">?</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Secret Objective & Possible Difficulty */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFF8E6] border border-[#F2DAA0] p-4 space-y-1">
              <p className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-700" />
                Secret Objective
              </p>
              <p className="text-sm sm:text-base font-semibold text-amber-950 leading-relaxed">
                {profile.secretObjective}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FBECEF]/70 border border-rose-200/80 p-4 space-y-1">
              <p className="text-xs font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Watch Out For
              </p>
              <p className="text-sm sm:text-base text-rose-950 leading-relaxed">
                {profile.possibleDifficulty}
              </p>
            </div>
          </div>

          {/* Role Key Vocabulary */}
          <div className="pt-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2.5">
              {level === 'A1'
                ? 'Helpful Role Words — Click to Listen'
                : 'Role Key Vocabulary — Click to Listen'}
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.roleVocabulary.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => speakEnglish(word, muted)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-800 text-sm font-semibold transition cursor-pointer border border-slate-200 min-h-[40px]"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-600" />
                  {word}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export const RoleCardsPanel: React.FC<RoleCardsPanelProps> = ({
  mission,
  lessonMode,
  level,
  muted,
}) => {
  const [revealA, setRevealA] = useState(false);
  const [revealB, setRevealB] = useState(false);

  useEffect(() => {
    setRevealA(false);
    setRevealB(false);
  }, [mission.id]);

  const handleToggleA = () => {
    setRevealA((prev) => {
      if (!prev) playFestiveChime('chime', muted);
      return !prev;
    });
  };

  const handleToggleB = () => {
    setRevealB((prev) => {
      if (!prev) playFestiveChime('chime', muted);
      return !prev;
    });
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Character Selection & Role Cards
          </h3>
          <p className="text-sm sm:text-base text-slate-600 mt-0.5">
            {lessonMode === 'teacher-student'
              ? 'Student takes Character A and Teacher takes Character B—open only your own card first.'
              : 'Each partner picks one character and reveals only their private card.'}
          </p>
        </div>

        {(revealA || revealB) && (
          <button
            type="button"
            onClick={() => {
              setRevealA(false);
              setRevealB(false);
            }}
            className="text-sm font-semibold text-slate-700 hover:text-slate-950 px-4 py-2 rounded-xl border border-slate-300 bg-white cursor-pointer whitespace-nowrap"
          >
            Hide Both Cards
          </button>
        )}
      </div>

      <div className="grid xl:grid-cols-2 gap-6 items-start">
        <SingleRoleCard
          profile={mission.roleA}
          side="A"
          lessonMode={lessonMode}
          level={level}
          isRevealed={revealA}
          onToggleReveal={handleToggleA}
          muted={muted}
        />
        <SingleRoleCard
          profile={mission.roleB}
          side="B"
          lessonMode={lessonMode}
          level={level}
          isRevealed={revealB}
          onToggleReveal={handleToggleB}
          muted={muted}
        />
      </div>
    </section>
  );
};
