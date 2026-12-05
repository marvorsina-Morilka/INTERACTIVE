import React from 'react';
import { ClipboardCheck, GraduationCap, MessageSquareHeart, UserCheck } from 'lucide-react';
import {
  AssessmentScores,
  MissionAssessment,
  MissionData,
} from '../types/adventure';

interface AssessmentPanelProps {
  mission: MissionData;
  assessment: MissionAssessment;
  notes: string;
  onUpdateAssessment: (next: MissionAssessment) => void;
  onUpdateNotes: (notes: string) => void;
}

const CRITERIA: {
  key: keyof AssessmentScores;
  label: string;
  hint: string;
}[] = [
  { key: 'fluency', label: 'Fluency', hint: 'Smooth flow without long silent pauses' },
  { key: 'vocabulary', label: 'Vocabulary Range', hint: 'Used mission words & festive phrases' },
  { key: 'grammar', label: 'Grammar Accuracy', hint: 'Clear verb forms & target structures' },
  { key: 'pronunciation', label: 'Pronunciation', hint: 'Clear sounds, stress & polite intonation' },
  { key: 'interaction', label: 'Interaction', hint: 'Listened, asked follow-ups & compromised' },
  { key: 'taskAchievement', label: 'Task Achievement', hint: 'Solved the problem & hit secret goals' },
];

export const AssessmentPanel: React.FC<AssessmentPanelProps> = ({
  mission,
  assessment,
  notes,
  onUpdateAssessment,
  onUpdateNotes,
}) => {
  const { mode, scores, strengths, areasToImprove, nextPractice } = assessment;

  const totalScore =
    scores.fluency +
    scores.vocabulary +
    scores.grammar +
    scores.pronunciation +
    scores.interaction +
    scores.taskAchievement;

  const setMode = (nextMode: 'self' | 'teacher') => {
    onUpdateAssessment({
      ...assessment,
      mode: nextMode,
      updatedAt: new Date().toISOString(),
    });
  };

  const setScore = (key: keyof AssessmentScores, value: number) => {
    onUpdateAssessment({
      ...assessment,
      scores: {
        ...scores,
        [key]: value,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const setField = (
    field: 'strengths' | 'areasToImprove' | 'nextPractice',
    value: string
  ) => {
    onUpdateAssessment({
      ...assessment,
      [field]: value,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 sm:p-7 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-800 flex items-center gap-1.5">
            <ClipboardCheck className="w-4 h-4" />
            Speaking Assessment Studio
          </p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {mode === 'self'
              ? 'Student Self-Assessment'
              : 'Teacher Evaluation & Feedback'}
          </h3>
          <p className="text-sm sm:text-base text-slate-600">
            Rate real spoken performance honestly (1 = needs support, 5 = confident and natural).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Mode Toggle */}
          <div className="inline-flex rounded-xl bg-[#FAF6EE] p-1 border border-[#E5DCCB]">
            <button
              type="button"
              onClick={() => setMode('self')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                mode === 'self'
                  ? 'bg-white text-sky-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              Self-Assessment
            </button>
            <button
              type="button"
              onClick={() => setMode('teacher')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                mode === 'teacher'
                  ? 'bg-white text-indigo-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Teacher Assessment
            </button>
          </div>

          <div className="rounded-2xl bg-[#E6F8F5] border border-emerald-200 px-4 py-2 text-center tabular-nums">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Total Score
            </span>
            <span className="font-display text-xl font-bold text-emerald-950">
              {totalScore} / 30
            </span>
          </div>
        </div>
      </div>

      {/* 6 Rating Criteria */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CRITERIA.map((item) => {
          const val = scores[item.key];
          return (
            <div
              key={item.key}
              className="rounded-2xl bg-[#FFFDF7] border border-[#E5DCCB] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{item.label}</span>
                  <span className="text-sm font-bold text-sky-800 tabular-nums">{val} / 5</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{item.hint}</p>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setScore(item.key, num)}
                    aria-label={`${item.label}: ${num} out of 5`}
                    className={`flex-1 min-h-[42px] rounded-xl text-sm font-bold border transition cursor-pointer tabular-nums ${
                      val === num
                        ? 'bg-sky-700 border-sky-800 text-white shadow-xs'
                        : val > num
                          ? 'bg-[#EAF5FF] border-sky-200 text-sky-900'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Qualitative Feedback Fields & Saved Student Notes */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Strengths
          </span>
          <textarea
            rows={3}
            value={strengths}
            onChange={(e) => setField('strengths', e.target.value)}
            placeholder="e.g. Polite requests, great compromise..."
            className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF7] focus:bg-white focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-slate-800"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-amber-900">
            Areas to Improve
          </span>
          <textarea
            rows={3}
            value={areasToImprove}
            onChange={(e) => setField('areasToImprove', e.target.value)}
            placeholder="e.g. Watch 3rd-person -s or conditional forms..."
            className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF7] focus:bg-white focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-slate-800"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Suggested Next Practice
          </span>
          <textarea
            rows={3}
            value={nextPractice}
            onChange={(e) => setField('nextPractice', e.target.value)}
            placeholder={`e.g. Try "${mission.grammarMission.primaryTarget}" again with a twist`}
            className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF7] focus:bg-white focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-slate-800"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wide text-rose-900 flex items-center gap-1.5">
            <MessageSquareHeart className="w-4 h-4 text-rose-500" />
            Mission Speaking Notes
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            placeholder="Write your best sentence or new phrase here..."
            className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF7] focus:bg-white focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-slate-800"
          />
        </label>
      </div>
    </section>
  );
};
