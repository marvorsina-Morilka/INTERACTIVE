import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  HelpCircle,
  LayoutGrid,
  Lock,
  MessageCircle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { CITIES_DATA } from '../data';
import {
  CITY_DISCOVERY_DATA,
  FACT_CATEGORY_META,
  getCityDiscoveryData,
  getCityDiscoveryProgress,
} from '../data/factsIndex';
import { CefrLevel, CityFactItem, FactCategory, MysteryFactItem } from '../types/adventure';
import { speakEnglish } from '../utils/audio';
import { CityVisualScene, getCitySecretsBanner } from './CityVisuals';
import { FactIllustration } from './FactIllustration';

interface DiscoveryGalleryPanelProps {
  cityId: string;
  level: CefrLevel;
  muted: boolean;
  discoveredFacts: string[];
  solvedMysteries: string[];
  factAnswers: Record<string, string>;
  focusSection?: 'facts' | 'mysteries';
  onDiscoverFact: (factId: string) => void;
  onSaveFactAnswer: (key: string, value: string) => void;
  onSolveMystery: (mysteryId: string) => void;
  onJumpToCity: (cityId: string) => void;
  onSwitchToSecrets?: () => void;
  onSwitchToFacts?: () => void;
}

const INTERACTION_LABELS: Record<CityFactItem['interaction']['type'], string> = {
  'true-false': 'True or False',
  'guess-city': 'Guess the City',
  'choose-answer': 'Quick Fact Quiz',
  'what-surprised': 'What Surprised You?',
  'fact-or-myth': 'Fact or Myth?',
  'complete-info': 'Complete the Fact',
  'would-you-visit': 'Would You Visit?',
  'compare-traditions': 'Compare Traditions',
  'tell-partner': 'Tell Your Partner',
  'what-would-you-do': 'What Would You Do?',
  'mini-roleplay': 'Mini Role-Play',
  'heritage-match': 'Heritage Match',
};

export const DiscoveryGalleryPanel: React.FC<DiscoveryGalleryPanelProps> = ({
  cityId,
  level,
  muted,
  discoveredFacts,
  solvedMysteries,
  factAnswers,
  focusSection = 'facts',
  onDiscoverFact,
  onSaveFactAnswer,
  onSolveMystery,
  onJumpToCity,
  onSwitchToSecrets,
  onSwitchToFacts,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | FactCategory>('all');
  const [browseMode, setBrowseMode] = useState<'spotlight' | 'all'>('spotlight');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [showUkrainian, setShowUkrainian] = useState<boolean>(true);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [wrongChoices, setWrongChoices] = useState<Record<string, number | null>>({});

  useEffect(() => {
    setSelectedCategory('all');
    setActiveIndex(0);
  }, [cityId]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const discovery = getCityDiscoveryData(cityId);

  if (!discovery) {
    return (
      <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FFF8E6] via-[#FFFDF7] to-[#EAF5FF] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            DID YOU KNOW? — Christmas & City Secrets
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            London Departure Hub Ready for Takeoff!
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            London serves as our Departure Hub with 3 West End Speaking Missions, the Royal Christmas Stamp, and 3 Hidden Treasures. Open any of the 7 international stops below to explore 15 illustrated facts and 3 Christmas Secrets!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CITY_DISCOVERY_DATA.map((item) => {
            const city = CITIES_DATA.find((c) => c.id === item.cityId);
            const prog = getCityDiscoveryProgress(item.cityId, discoveredFacts, solvedMysteries);
            return (
              <button
                key={item.cityId}
                type="button"
                onClick={() => onJumpToCity(item.cityId)}
                className="group rounded-2xl border border-[#E5DCCB] bg-white hover:border-sky-400 overflow-hidden text-left transition cursor-pointer shadow-xs"
              >
                <CityVisualScene
                  cityId={item.cityId}
                  cityName={city?.name ?? item.cityId}
                  aspectClass="aspect-[16/10]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <div>
                      <p className="text-xs font-semibold text-amber-200">{city?.country}</p>
                      <p className="font-display text-lg font-bold leading-tight">
                        {city?.name ?? item.cityId}
                      </p>
                    </div>
                    <span className="text-xs font-bold tabular-nums bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg">
                      {prog.factsFound}/15
                    </span>
                  </div>
                </CityVisualScene>
                <div className="px-4 py-3 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{prog.mysteriesSolved}/3 Christmas Secrets</span>
                  <span className="text-sky-700 font-bold group-hover:underline">Open →</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const progress = getCityDiscoveryProgress(cityId, discoveredFacts, solvedMysteries);
  const filteredFacts =
    selectedCategory === 'all'
      ? discovery.facts
      : discovery.facts.filter((f) => f.category === selectedCategory);
  const safeIndex = Math.min(activeIndex, Math.max(0, filteredFacts.length - 1));
  const spotlightFact = filteredFacts[safeIndex];

  const handleQuizOption = (fact: CityFactItem, optionIdx: number) => {
    const correctIdx = fact.interaction.correctIndex ?? 0;
    onSaveFactAnswer(fact.id, String(optionIdx));
    if (optionIdx === correctIdx) {
      setWrongChoices((prev) => ({ ...prev, [fact.id]: null }));
      onDiscoverFact(fact.id);
    } else {
      setWrongChoices((prev) => ({ ...prev, [fact.id]: optionIdx }));
    }
  };

  const handleMysteryOption = (mystery: MysteryFactItem, optionIdx: number) => {
    onSaveFactAnswer(mystery.id, String(optionIdx));
    if (optionIdx === mystery.correctIndex) {
      setWrongChoices((prev) => ({ ...prev, [mystery.id]: null }));
      onSolveMystery(mystery.id);
    } else {
      setWrongChoices((prev) => ({ ...prev, [mystery.id]: optionIdx }));
    }
  };

  const renderFactSpread = (fact: CityFactItem, factNumber: number) => {
    const catMeta = FACT_CATEGORY_META[fact.category];
    const adapted = fact.byLevel[level];
    const isDiscovered = discoveredFacts.includes(fact.id);
    const isQuizType = fact.interaction.options && fact.interaction.options.length > 0;
    const savedAnswer = factAnswers[fact.id] ?? '';
    const wrongIdx = wrongChoices[fact.id];

    return (
      <article
        key={fact.id}
        className={`rounded-3xl border bg-white/95 p-5 sm:p-8 shadow-sm transition animate-pop-in ${
          isDiscovered ? 'border-emerald-300 ring-1 ring-emerald-100' : 'border-[#E5DCCB]'
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: 16:10 3D Storybook Scene */}
          <div className="lg:col-span-5 space-y-3">
            <FactIllustration
              motif={fact.motif}
              cityId={cityId}
              factId={fact.id}
              title={fact.title}
              className="w-full aspect-[16/10] rounded-2xl border border-[#E5DCCB] shadow-sm"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold">
              <span className="text-slate-600">
                {catMeta.emoji} {catMeta.label} · Fact {factNumber} of {filteredFacts.length}
              </span>
              {isDiscovered ? (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Discovered (+10 pts)
                </span>
              ) : (
                <span className="text-amber-800">+10 Discovery pts</span>
              )}
            </div>

            {fact.isLegendOrSeasonalNote && (
              <p className="text-xs sm:text-sm font-semibold text-amber-900 bg-[#FFF8E6] border border-amber-200 rounded-2xl px-4 py-2.5 leading-relaxed">
                Seasonal Note: {fact.isLegendOrSeasonalNote}
              </p>
            )}
          </div>

          {/* Right Column: Editorial Prose + DID YOU KNOW? + Vocab + Exercise Studio */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                {fact.title}
              </h3>
              <button
                type="button"
                onClick={() => speakEnglish(adapted.englishFact, muted)}
                title="Listen to English fact"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EAF5FF] hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Listen
              </button>
            </div>

            <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
              {adapted.englishFact}
            </p>

            {showUkrainian && (
              <div className="rounded-2xl bg-gradient-to-r from-[#EAF5FF]/90 to-[#F2EEFF]/75 border border-sky-200/80 px-5 py-3.5 text-sm text-slate-800 leading-relaxed">
                <span className="font-bold text-sky-900 block mb-1 text-xs uppercase tracking-wider">
                  DID YOU KNOW? · Цікаве пояснення
                </span>
                {fact.ukrainianExplanation}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Key Vocabulary ({level})
              </p>
              <div className="flex flex-wrap gap-2">
                {adapted.vocab.map((v) => (
                  <button
                    key={v.word}
                    type="button"
                    onClick={() => speakEnglish(v.word, muted, 0.9)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 bg-[#F2EEFF]/70 hover:bg-indigo-100 text-xs sm:text-sm transition cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-indigo-700" />
                    <span className="font-bold text-indigo-950">{v.word}</span>
                    <span className="text-slate-600">— {v.translationUa}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="text-sm sm:text-base text-rose-950 leading-relaxed">
                <span className="font-bold uppercase tracking-wider text-xs text-rose-700 block mb-0.5">
                  Speak & Discuss
                </span>
                {adapted.discussionQuestion}
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(adapted.discussionQuestion, muted)}
                aria-label="Hear discussion question"
                className="p-2.5 rounded-xl bg-[#FBECEF] border border-rose-200 text-rose-800 hover:bg-rose-100 shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-[#FFF8E6]/75 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  {INTERACTION_LABELS[fact.interaction.type]}
                </span>
                <span className="text-xs font-bold text-amber-800">+10 Discovery pts</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                {fact.interaction.prompt}
              </p>

              {isQuizType ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-2">
                    {fact.interaction.options!.map((opt, optIdx) => {
                      const isCorrect = optIdx === (fact.interaction.correctIndex ?? 0);
                      const wasPickedRight = isDiscovered && isCorrect;
                      const wasPickedWrong = wrongIdx === optIdx && !isCorrect;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleQuizOption(fact, optIdx)}
                          className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer min-h-[42px] ${
                            wasPickedRight
                              ? 'bg-emerald-700 border-emerald-800 text-white shadow-xs'
                              : wasPickedWrong
                                ? 'bg-rose-100 border-rose-300 text-rose-900'
                                : 'bg-white border-amber-200 hover:border-sky-400 text-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongIdx !== undefined && wrongIdx !== null && !isDiscovered && (
                    <p className="text-xs font-semibold text-rose-700">
                      Not quite—check the English story above and try another option!
                    </p>
                  )}

                  {isDiscovered && (
                    <p className="text-sm font-semibold text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
                      ✓ {fact.interaction.feedbackText}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={savedAnswer}
                      onChange={(e) => onSaveFactAnswer(fact.id, e.target.value)}
                      placeholder="Write a quick English idea or spoken summary..."
                      className="flex-1 min-w-0 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                    />
                    <button
                      type="button"
                      onClick={() => onDiscoverFact(fact.id)}
                      className={`shrink-0 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap min-h-[42px] ${
                        isDiscovered
                          ? 'bg-emerald-700 text-white'
                          : 'bg-sky-700 hover:bg-sky-800 text-white shadow-xs'
                      }`}
                    >
                      {isDiscovered ? 'Discovered ✓' : 'I Shared & Discovered!'}
                    </button>
                  </div>
                  {isDiscovered && (
                    <p className="text-sm font-semibold text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
                      ✓ {fact.interaction.feedbackText}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  /* ================= DEDICATED CHRISTMAS SECRETS VAULT VIEW ================= */
  if (focusSection === 'mysteries') {
    return (
      <div className="space-y-6 animate-pop-in">
        {/* 16:9 Panoramic Mystery Vault Banner */}
        <section className="rounded-3xl border border-rose-200/80 bg-gradient-to-br from-[#FBECEF] via-[#FFFDF7] to-[#FFF8E6] overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative aspect-video lg:aspect-auto">
              <img
                src={getCitySecretsBanner(cityId)}
                alt={`${discovery.galleryTitle} Christmas Secrets scene`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" />
                  Christmas Secrets · 3 City Mystery Riddles
                </p>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                  Crack All 3 Secrets of {discovery.galleryTitle}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Solve each festive mystery riddle (+20 pts each) to unlock level-adapted cultural takeaways and practice your City Speaking Finale!
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rose-200/70">
                <span className="text-sm font-bold text-rose-900 tabular-nums">
                  {progress.mysteriesSolved} / {progress.totalMysteries} Secrets Cracked · Level {level}
                </span>
                {onSwitchToFacts && (
                  <button
                    type="button"
                    onClick={onSwitchToFacts}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#EAF5FF] border border-[#E5DCCB] text-xs sm:text-sm font-bold text-sky-900 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    Browse 15 City Facts →
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3 Mystery Cards */}
        <div className="grid lg:grid-cols-3 gap-5">
          {discovery.mysteries.map((mystery, idx) => {
            const solved = solvedMysteries.includes(mystery.id);
            const hintOpen = !!openHints[mystery.id];
            const wrongOpt = wrongChoices[mystery.id];

            return (
              <article
                key={mystery.id}
                className={`rounded-3xl border bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 ${
                  solved ? 'border-emerald-300 ring-1 ring-emerald-100' : 'border-rose-200/90'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-rose-800 uppercase tracking-wider">
                      Christmas Secret #{idx + 1}
                    </span>
                    {solved ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Solved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Lock className="w-4 h-4" />
                        Locked
                      </span>
                    )}
                  </div>

                  <FactIllustration
                    motif={mystery.motif}
                    cityId={cityId}
                    factId={mystery.id}
                    title={`Secret #${idx + 1}`}
                    className="w-full aspect-[16/10] rounded-2xl border border-[#E5DCCB]"
                  />

                  <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    {mystery.riddleQuestion}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [mystery.id]: !prev[mystery.id] }))
                      }
                      className="text-xs sm:text-sm font-bold text-indigo-700 hover:underline cursor-pointer"
                    >
                      {hintOpen ? 'Hide Secret Clue' : 'Show Secret Clue'}
                    </button>
                    {hintOpen && (
                      <p className="text-xs sm:text-sm text-indigo-950 bg-[#F2EEFF] border border-indigo-200 rounded-xl px-3.5 py-2.5 mt-1.5 leading-relaxed">
                        {mystery.hint}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="grid gap-2">
                    {mystery.options.map((opt, optIdx) => {
                      const isRight = solved && optIdx === mystery.correctIndex;
                      const isWrong = wrongOpt === optIdx && optIdx !== mystery.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleMysteryOption(mystery, optIdx)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer min-h-[42px] ${
                            isRight
                              ? 'bg-emerald-700 border-emerald-800 text-white'
                              : isWrong
                                ? 'bg-rose-100 border-rose-300 text-rose-900'
                                : 'bg-[#FFFDF7] hover:bg-[#FFF8E6] border-slate-200 text-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {wrongOpt !== undefined && wrongOpt !== null && !solved && (
                    <p className="text-xs font-semibold text-rose-700">
                      Try again—check the secret clue above!
                    </p>
                  )}

                  {solved && (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 animate-pop-in">
                      <p className="text-xs sm:text-sm font-bold text-emerald-950">
                        {mystery.revealExplanation}
                      </p>
                      <div className="flex items-start justify-between gap-2 pt-2 border-t border-emerald-200/70">
                        <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                          <span className="font-bold">{level} Takeaway: </span>
                          {mystery.revealedFactByLevel[level]}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(mystery.revealedFactByLevel[level], muted)
                          }
                          aria-label="Hear unlocked mystery summary"
                          className="p-2 rounded-lg bg-white border border-emerald-200 text-emerald-800 shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* City Speaking Connection */}
        <section className="rounded-3xl border border-sky-200/80 bg-gradient-to-r from-[#EAF5FF] via-[#FFFDF7] to-[#E6F8F5] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-6 h-6 text-sky-700" />
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {discovery.speakingConnection.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => speakEnglish(discovery.speakingConnection.byLevel[level], muted)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-sky-900 text-xs sm:text-sm font-bold cursor-pointer shadow-xs"
            >
              <Volume2 className="w-4 h-4" />
              Listen Task ({level})
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {discovery.speakingConnection.tasks.map((task, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/95 border border-[#E5DCCB] p-4 text-sm text-slate-700 leading-relaxed"
              >
                <span className="font-bold text-sky-800 text-xs uppercase tracking-wider block mb-1">
                  Step {idx + 1}
                </span>
                {task}
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#FFF8E6] to-[#F5E6C4]/55 border border-amber-300/80 p-5 text-sm sm:text-base text-slate-900 leading-relaxed">
            <span className="font-bold text-amber-900 uppercase tracking-wider text-xs block mb-1">
              Your Level {level} Speaking Challenge
            </span>
            <span className="font-semibold">{discovery.speakingConnection.byLevel[level]}</span>
          </div>
        </section>
      </div>
    );
  }

  /* ================= CITY FACTS (15) MAGAZINE VIEW ================= */
  return (
    <div className="space-y-6 animate-pop-in">
      {/* 1. Editorial Discovery Header & Controls */}
      <section className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-[#F2EEFF]/80 via-[#FFFDF7] to-[#FFF8E6]/85 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              DID YOU KNOW? · Travel Magazine · Level {level}
              {progress.isCityFullyExplored && (
                <span className="text-emerald-700">· City Fully Explored!</span>
              )}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {discovery.galleryTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              {discovery.gallerySubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl bg-white p-1 border border-[#E5DCCB]">
              <button
                type="button"
                onClick={() => setBrowseMode('spotlight')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  browseMode === 'spotlight'
                    ? 'bg-sky-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Magazine Deck
              </button>
              <button
                type="button"
                onClick={() => setBrowseMode('all')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  browseMode === 'all'
                    ? 'bg-sky-700 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                All ({filteredFacts.length})
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowUkrainian((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5DCCB] bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
            >
              {showUkrainian ? (
                <Eye className="w-4 h-4 text-sky-600" />
              ) : (
                <EyeOff className="w-4 h-4 text-slate-400" />
              )}
              {showUkrainian ? 'UA Notes: ON' : 'UA Notes: OFF'}
            </button>
          </div>
        </div>

        {/* Explorer Progress Strip */}
        <div className="grid sm:grid-cols-3 gap-4 border-t border-b border-indigo-100 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                City Facts Discovered
              </p>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                {progress.factsFound} / {progress.totalFacts}
              </p>
            </div>
            <div className="w-24 h-2.5 rounded-full bg-white border border-slate-200 overflow-hidden">
              <div
                className="h-full bg-sky-600 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.round((progress.factsFound / Math.max(progress.totalFacts, 1)) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 sm:border-l sm:border-indigo-100 sm:pl-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {discovery.badgeTitle}
              </p>
              <p className="font-display text-lg font-bold text-emerald-900 tabular-nums">
                Tier {progress.badgeTiersEarned} / 3{' '}
                <span className="text-xs font-semibold text-slate-500">(5 · 10 · 15)</span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((tier) => (
                <Award
                  key={tier}
                  className={`w-5 h-5 ${
                    progress.badgeTiersEarned >= tier ? 'text-emerald-600' : 'text-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:border-l sm:border-indigo-100 sm:pl-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Christmas Secrets
              </p>
              <p className="font-display text-xl font-bold text-rose-800 tabular-nums">
                {progress.mysteriesSolved} / {progress.totalMysteries}
              </p>
            </div>
            {onSwitchToSecrets && (
              <button
                type="button"
                onClick={onSwitchToSecrets}
                className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-900 cursor-pointer whitespace-nowrap"
              >
                Open Secrets →
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                : 'bg-white text-slate-700 border-[#E5DCCB] hover:border-sky-300'
            }`}
          >
            All Facts ({discovery.facts.length})
          </button>
          {(['history', 'christmas', 'unusual', 'food'] as FactCategory[]).map((cat) => {
            const meta = FACT_CATEGORY_META[cat];
            const count = discovery.facts.filter((f) => f.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-sky-700 text-white border-sky-700 shadow-xs'
                    : 'bg-white text-slate-700 border-[#E5DCCB] hover:border-sky-300'
                }`}
              >
                <span>{meta.emoji}</span>
                <span>{meta.label}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Magazine Deck OR All Cards */}
      {browseMode === 'spotlight' && spotlightFact ? (
        <div className="space-y-4">
          {renderFactSpread(spotlightFact, safeIndex + 1)}

          {/* Deck Pagination & Visual Chapter Strip */}
          <div className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={safeIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E5DCCB] bg-[#FFFDF7] hover:bg-[#EAF5FF] text-xs sm:text-sm font-bold text-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Fact
              </button>

              <span className="text-xs sm:text-sm font-bold text-slate-700 tabular-nums">
                Page {safeIndex + 1} of {filteredFacts.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => Math.min(filteredFacts.length - 1, prev + 1))
                }
                disabled={safeIndex >= filteredFacts.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Next Fact
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Jump Chapter Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-2 pt-2 border-t border-slate-100">
              {filteredFacts.map((fact, idx) => {
                const isSelected = idx === safeIndex;
                const isDone = discoveredFacts.includes(fact.id);
                return (
                  <button
                    key={fact.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-xl border p-2 text-left transition cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'border-sky-600 bg-[#EAF5FF] ring-1 ring-sky-200'
                        : isDone
                          ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50'
                          : 'border-[#E5DCCB] bg-[#FFFDF7] hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 tabular-nums ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                            ? 'bg-sky-700 text-white'
                            : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </span>
                    <span className="text-[11px] font-bold text-slate-800 truncate">
                      {fact.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <section className="space-y-5">
          {filteredFacts.map((fact, idx) => renderFactSpread(fact, idx + 1))}
        </section>
      )}
    </div>
  );
};
