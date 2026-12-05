import React, { useEffect, useState } from 'react';
import { Award, Clock, HelpCircle, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { CefrLevel, FollowUpQuestionItem, MissionData } from '../types/adventure';
import { playFestiveChime, speakEnglish } from '../utils/audio';

interface FollowUpAndChallengeProps {
  mission: MissionData;
  level: CefrLevel;
  muted: boolean;
}

export const FollowUpAndChallenge: React.FC<FollowUpAndChallengeProps> = ({
  mission,
  level,
  muted,
}) => {
  const [queue, setQueue] = useState<FollowUpQuestionItem[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<FollowUpQuestionItem>(
    mission.followUpQuestions[0]
  );
  const [askedCount, setAskedCount] = useState<number>(1);

  useEffect(() => {
    const [first, ...rest] = mission.followUpQuestions;
    setCurrentQuestion(first);
    setQueue(rest);
    setAskedCount(1);
  }, [mission.id, mission.followUpQuestions]);

  const handleNextQuestion = () => {
    let pool = [...queue];
    if (pool.length === 0) {
      pool = mission.followUpQuestions.filter((q) => q.id !== currentQuestion.id);
      if (pool.length === 0) pool = [...mission.followUpQuestions];
      setAskedCount(1);
    } else {
      setAskedCount((prev) => prev + 1);
    }
    const randomIndex = Math.floor(Math.random() * pool.length);
    const picked = pool[randomIndex];
    const remaining = pool.filter((_, idx) => idx !== randomIndex);
    setCurrentQuestion(picked);
    setQueue(remaining);
    playFestiveChime('chime', muted);
  };

  const challenge = mission.finalChallenge;
  const questionText = currentQuestion.byLevel[level];

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Follow-Up Question Stage */}
      <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                Follow-Up Question Generator · {level}
              </p>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                Extend the Conversation
              </h3>
            </div>
            <span className="text-sm font-bold text-slate-600 tabular-nums">
              Question {Math.min(askedCount, mission.followUpQuestions.length)} of{' '}
              {mission.followUpQuestions.length}
            </span>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#FFFDF7] to-[#FBECEF]/45 border border-rose-200/80 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
                Topic Focus · {currentQuestion.type}
              </span>
              <button
                type="button"
                onClick={() => speakEnglish(questionText, muted)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-xs font-bold text-sky-800 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen
              </button>
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              “{questionText}”
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-sm text-slate-500">
            Cycles through all {mission.followUpQuestions.length} unique prompts without repeating.
          </p>
          <button
            type="button"
            onClick={handleNextQuestion}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer shadow-sm whitespace-nowrap min-h-[44px]"
          >
            <RefreshCw className="w-4 h-4" />
            NEXT QUESTION
          </button>
        </div>
      </section>

      {/* Final Speaking Challenge */}
      <section className="rounded-3xl border border-emerald-200/90 bg-gradient-to-br from-[#E6F8F5]/80 via-[#FFFDF7] to-[#EAF5FF]/70 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-100 pb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              Final Speaking Challenge
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              {challenge.title}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-900 tabular-nums">
            <Clock className="w-4 h-4 text-emerald-600" />
            {challenge.suggestedTime} · Min {challenge.minIdeas} ideas
          </span>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{challenge.objective}</p>

        <div className="rounded-2xl bg-white border border-emerald-200/90 p-5 space-y-2 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wide text-emerald-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            {level} Challenge Task
          </span>
          <p className="text-base font-semibold text-slate-900 leading-relaxed">
            {challenge.byLevel[level]}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 pt-1 text-sm">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 block">
              Required Vocabulary
            </span>
            <span className="text-slate-700 leading-relaxed block">
              {challenge.requiredVocabNote}
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 block">
              Required Grammar
            </span>
            <span className="text-slate-700 leading-relaxed block">
              {challenge.requiredGrammar}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
