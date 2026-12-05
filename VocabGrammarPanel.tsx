import React from 'react';
import { BookOpen, CheckSquare, Sparkles, Square, Volume2 } from 'lucide-react';
import { LEVEL_VOCAB_TARGETS } from '../data';
import { CefrLevel, MissionData } from '../types/adventure';
import { speakEnglish } from '../utils/audio';

interface VocabGrammarPanelProps {
  mission: MissionData;
  level: CefrLevel;
  checkedItems: string[];
  onToggleVocabItem: (item: string) => void;
  muted: boolean;
}

export const VocabGrammarPanel: React.FC<VocabGrammarPanelProps> = ({
  mission,
  level,
  checkedItems,
  onToggleVocabItem,
  muted,
}) => {
  const bank = mission.vocabByLevel[level];
  const target = LEVEL_VOCAB_TARGETS[level];

  const wordList = [...bank.essentialWords, ...bank.topicVocab];
  const exprList = [...bank.usefulExpressions, ...bank.travelPhrases, ...bank.challengeExpressions];

  const checkedWordsCount = checkedItems.filter((item) => wordList.includes(item)).length;
  const checkedExprCount = checkedItems.filter((item) => exprList.includes(item)).length;
  const targetReached =
    checkedWordsCount >= target.words && checkedExprCount >= target.expressions;

  const categories: {
    key: string;
    label: string;
    items: string[];
    surfaceTone: string;
  }[] = [
    {
      key: 'essential',
      label: 'Essential Words',
      items: bank.essentialWords,
      surfaceTone: 'border-sky-200/80 bg-[#F4FAFF]',
    },
    {
      key: 'useful',
      label: 'Useful Expressions',
      items: bank.usefulExpressions,
      surfaceTone: 'border-rose-200/80 bg-[#FFF7F9]',
    },
    {
      key: 'travel',
      label: 'Travel & Situation Phrases',
      items: bank.travelPhrases,
      surfaceTone: 'border-indigo-200/80 bg-[#F7F5FF]',
    },
    {
      key: 'topic',
      label: 'Destination Topic Vocabulary',
      items: bank.topicVocab,
      surfaceTone: 'border-amber-200/80 bg-[#FFFDF4]',
    },
    {
      key: 'challenge',
      label: 'Challenge Expressions',
      items: bank.challengeExpressions,
      surfaceTone: 'border-emerald-200/80 bg-[#F3FBF7]',
    },
  ];

  const grammar = mission.grammarMission;

  return (
    <div className="grid xl:grid-cols-12 gap-6">
      {/* Vocabulary Studio (7 columns on xl) */}
      <section className="xl:col-span-7 rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 sm:p-7 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
              Vocabulary Studio · Level {level}
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Target Goal: {target.label}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Tick off each word or phrase as you say it naturally in your speaking round. Click any speaker button to hear pronunciation.
            </p>
          </div>

          <div
            className={`px-4 py-2.5 rounded-2xl border text-sm font-bold tabular-nums shrink-0 ${
              targetReached
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-[#FAF6EE] border-[#E5DCCB] text-slate-800'
            }`}
          >
            <div>
              Words: {checkedWordsCount} / {target.words}
            </div>
            {target.expressions > 0 && (
              <div className="text-xs font-semibold opacity-85">
                Expressions: {checkedExprCount} / {target.expressions}
              </div>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className={`rounded-2xl border p-4 space-y-3 ${cat.surfaceTone} ${
                cat.key === 'challenge' ? 'sm:col-span-2' : ''
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => {
                  const isChecked = checkedItems.includes(item);
                  return (
                    <div
                      key={item}
                      className={`inline-flex items-center rounded-xl border text-sm font-medium transition min-h-[40px] ${
                        isChecked
                          ? 'bg-emerald-700 border-emerald-800 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-sky-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleVocabItem(item)}
                        className="inline-flex items-center gap-2 px-3 py-2 cursor-pointer text-left"
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 shrink-0 text-slate-400" />
                        )}
                        <span>{item}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakEnglish(item, muted)}
                        title={`Pronounce: ${item}`}
                        aria-label={`Pronounce ${item}`}
                        className={`pr-2.5 pl-1.5 py-2 cursor-pointer ${
                          isChecked
                            ? 'text-emerald-100 hover:text-white'
                            : 'text-sky-700 hover:text-sky-900'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grammar Studio (5 columns on xl) */}
      <section className="xl:col-span-5 rounded-3xl border border-indigo-200/80 bg-gradient-to-b from-[#F2EEFF]/65 via-white to-[#FFFDF7] p-6 sm:p-7 shadow-sm space-y-5">
        <div className="border-b border-indigo-100 pb-4 space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-800">
            <BookOpen className="w-4 h-4" />
            Grammar Studio
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {grammar.primaryTarget}
          </h3>
          {grammar.secondaryTarget && (
            <p className="text-sm font-semibold text-indigo-700">
              Bonus Focus: {grammar.secondaryTarget}
            </p>
          )}
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{grammar.explanation}</p>

        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Key Sentence Patterns
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-800 font-medium">
            {grammar.structures.map((s, idx) => (
              <li key={idx} className="flex gap-2.5 items-baseline">
                <span className="text-indigo-500 font-bold">→</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 pt-2 border-t border-indigo-100">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            In-Context Examples (Click to Listen)
          </p>
          <div className="space-y-2">
            {grammar.examples.map((ex, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => speakEnglish(ex, muted)}
                className="w-full text-left rounded-2xl bg-white hover:bg-[#F2EEFF]/60 border border-slate-200 px-4 py-3 text-sm text-slate-800 flex items-start justify-between gap-3 transition cursor-pointer"
              >
                <span className="leading-relaxed">{ex}</span>
                <Volume2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFF8E6] border border-amber-200 p-4 text-sm text-amber-950 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold uppercase tracking-wide text-xs block text-amber-900">
              Grammar Speaking Goal
            </span>
            <p className="leading-relaxed">{grammar.speakingTask}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
