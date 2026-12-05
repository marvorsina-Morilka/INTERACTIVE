import React, { useEffect, useState } from 'react';
import { RotateCcw, Sparkles, Zap } from 'lucide-react';
import { LessonMode, MissionData, PlotTwistData } from '../types/adventure';
import { playFestiveChime } from '../utils/audio';

interface PlotTwistPanelProps {
  mission: MissionData;
  lessonMode: LessonMode;
  muted: boolean;
}

export const PlotTwistPanel: React.FC<PlotTwistPanelProps> = ({
  mission,
  lessonMode,
  muted,
}) => {
  const [queue, setQueue] = useState<PlotTwistData[]>([]);
  const [currentTwist, setCurrentTwist] = useState<PlotTwistData | null>(null);
  const [seenCount, setSeenCount] = useState<number>(0);

  useEffect(() => {
    setQueue([]);
    setCurrentTwist(null);
    setSeenCount(0);
  }, [mission.id]);

  const drawNextTwist = () => {
    let pool = [...queue];
    if (pool.length === 0) {
      pool = [...mission.plotTwists];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      if (currentTwist && pool.length > 1 && pool[0].id === currentTwist.id) {
        [pool[0], pool[1]] = [pool[1], pool[0]];
      }
    }
    const [picked, ...rest] = pool;
    setCurrentTwist(picked);
    setQueue(rest);
    setSeenCount((prev) => (prev >= mission.plotTwists.length ? 1 : prev + 1));
    playFestiveChime('twist', muted);
  };

  const labelA = lessonMode === 'teacher-student' ? 'Student Reaction' : 'Student A Reaction';
  const labelB = lessonMode === 'teacher-student' ? 'Teacher Reaction' : 'Student B Reaction';

  return (
    <section className="rounded-3xl border border-[#ECCF93] bg-gradient-to-r from-[#FFF7DF] via-[#FFFDF7] to-[#FCECEF] p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm font-bold text-amber-800 flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            Interactive Plot Twist Stage
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Unexpected Christmas Twist!
          </h3>
          <p className="text-sm sm:text-base text-slate-600 mt-0.5">
            Trigger a mid-conversation surprise so both speakers adapt naturally in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={drawNextTwist}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white text-sm sm:text-base font-bold shadow-md transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
        >
          {currentTwist ? (
            <>
              <RotateCcw className="w-4 h-4" />
              SURPRISE ME AGAIN!
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              SURPRISE ME!
            </>
          )}
        </button>
      </div>

      {currentTwist ? (
        <div className="animate-gift-reveal rounded-2xl bg-white border border-amber-300/80 p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-100">
            <h4 className="font-display text-xl font-bold text-rose-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              {currentTwist.title}
            </h4>
            <span className="text-sm font-semibold text-slate-500 tabular-nums">
              Twist {seenCount} of {mission.plotTwists.length}
            </span>
          </div>

          <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed bg-[#FFF9EB] rounded-2xl px-5 py-4 border border-amber-200/80">
            {currentTwist.eventText}
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F4FAFF] border border-sky-200 p-4 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-sky-900">{labelA}</p>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {currentTwist.taskA}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FDF3F6] border border-rose-200 p-4 space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-rose-900">{labelB}</p>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {currentTwist.taskB}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-amber-300 bg-white/70 px-6 py-5 text-center text-sm sm:text-base text-slate-600">
          Press <strong>SURPRISE ME!</strong> during Round 2 or Round 3 when you want to test quick thinking ({mission.plotTwists.length} unique twists ready for this mission).
        </div>
      )}
    </section>
  );
};
