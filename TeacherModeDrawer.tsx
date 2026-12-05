import React from 'react';
import {
  AlertCircle,
  BookMarked,
  Clock,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { MissionData } from '../types/adventure';

interface TeacherModeDrawerProps {
  mission: MissionData;
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherModeDrawer: React.FC<TeacherModeDrawerProps> = ({
  mission,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const guide = mission.teacherGuide;

  return (
    <section className="animate-pop-in rounded-3xl border border-indigo-200 bg-gradient-to-br from-[#F2EEFF]/90 via-[#FFFDF7] to-[#EAF5FF]/75 p-6 sm:p-7 shadow-md space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-200/70 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-700 text-white flex items-center justify-center shadow-xs">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
              CELTA Lesson Support · Teacher Mode
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Teaching Guide: {mission.title}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
        >
          Close Teacher Panel
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm sm:text-base">
        <div className="space-y-2 pb-4 md:pb-0 border-b md:border-b-0 border-indigo-100">
          <p className="text-xs font-bold text-indigo-900 flex items-center gap-1.5 uppercase tracking-wide">
            <Target className="w-4 h-4 text-indigo-600" />
            Lesson Objective
          </p>
          <p className="text-slate-700 leading-relaxed">{guide.lessonObjective}</p>
        </div>

        <div className="space-y-2 pb-4 md:pb-0 border-b md:border-b-0 border-indigo-100">
          <p className="text-xs font-bold text-indigo-900 flex items-center gap-1.5 uppercase tracking-wide">
            <BookMarked className="w-4 h-4 text-indigo-600" />
            Target Vocabulary & Grammar
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>Vocab:</strong> {guide.targetVocabulary}
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>Grammar:</strong> {guide.grammarFocus}
          </p>
        </div>

        <div className="space-y-2 pb-4 lg:pb-0 border-b lg:border-b-0 border-indigo-100">
          <p className="text-xs font-bold text-indigo-900 flex items-center gap-1.5 uppercase tracking-wide">
            <Clock className="w-4 h-4 text-indigo-600" />
            Suggested Timing & Outcome
          </p>
          <p className="font-semibold text-indigo-800">{guide.suggestedTiming}</p>
          <p className="text-slate-700 leading-relaxed">{guide.expectedOutcome}</p>
        </div>

        <div className="space-y-2 pt-2 border-t border-indigo-100/80">
          <p className="text-xs font-bold text-rose-900 flex items-center gap-1.5 uppercase tracking-wide">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            Common Student Mistakes
          </p>
          <ul className="space-y-1.5 text-slate-700">
            {guide.commonMistakes.map((m, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-rose-500 font-bold">•</span>
                <span className="leading-relaxed">{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 pt-2 border-t border-indigo-100/80">
          <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 uppercase tracking-wide">
            <Layers className="w-4 h-4 text-emerald-600" />
            Level Differentiation
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>Easier Support:</strong> {guide.easierAdaptation}
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>Stronger Challenge:</strong> {guide.challengingAdaptation}
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-indigo-100/80">
          <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5 uppercase tracking-wide">
            <Sparkles className="w-4 h-4 text-amber-600" />
            Extension & Assessment Focus
          </p>
          <p className="text-slate-700 leading-relaxed">
            <strong>Extension:</strong> {guide.extensionActivity}
          </p>
          <p className="text-slate-700 leading-relaxed flex items-start gap-1.5">
            <TrendingUp className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
            <span>
              <strong>Assess:</strong> {guide.assessmentFocus}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
