import React from 'react';
import { ArrowRight, Compass, Plane, Sparkles, Stamp, Trophy } from 'lucide-react';
import { LEVEL_DESCRIPTIONS } from '../data';
import { getWorldDiscoveryTotals } from '../data/factsIndex';
import { AppState, CefrLevel } from '../types/adventure';
import { HeroAirportVisual } from './CityVisuals';
import { WorldRouteMap } from './WorldRouteMap';

interface WelcomeHeroScreenProps {
  state: AppState;
  totalPoints: number;
  onStartAdventure: () => void;
  onSelectLevel: (level: CefrLevel) => void;
  onSelectCityAndEnter: (cityId: string) => void;
  onOpenCollection: () => void;
}

export const WelcomeHeroScreen: React.FC<WelcomeHeroScreenProps> = ({
  state,
  totalPoints,
  onStartAdventure,
  onSelectLevel,
  onSelectCityAndEnter,
  onOpenCollection,
}) => {
  const discoveryTotals = getWorldDiscoveryTotals(
    state.discoveredFacts,
    state.solvedMysteries
  );
  const hasProgress =
    state.completedMissions.length > 0 ||
    state.discoveredFacts.length > 0 ||
    state.foundHiddenItems.length > 0;

  const overallPercent = Math.min(
    100,
    Math.round(
      ((state.completedMissions.length / 24) * 55 +
        (discoveryTotals.factsFound / Math.max(1, discoveryTotals.totalFacts)) * 45)
    )
  );

  return (
    <div className="space-y-8 animate-pop-in">
      {/* 16:9 Grand Storybook Airport Hero */}
      <section className="relative rounded-3xl overflow-hidden border border-[#E5DCCB] shadow-md bg-[#FFFDF7]">
        <HeroAirportVisual className="w-full max-h-[620px]">
          {/* Animated drifting cloud shimmer + gliding mini plane overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 right-12 hidden md:flex items-center gap-2 text-white/90 animate-plane-cruise drop-shadow"
          >
            <div className="w-16 h-0.5 border-t-2 border-dashed border-amber-200/90" />
            <Plane className="w-6 h-6 text-amber-100 rotate-12" />
          </div>

          {/* Measured contrast scrim for crisp readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/65 via-slate-900/20 to-transparent" />

          {/* Hero Copy & Primary CTA */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3 text-white">
              <p className="text-sm font-semibold text-amber-200 tracking-wide">
                Around the World · Interactive English Travel Adventure
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                CHRISTMAS AIRLINES
              </h1>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                Board the festive winter jet across 8 iconic destinations—solve 24 real-life speaking missions, uncover 105 verified city secrets, and collect every passport stamp.
              </p>

              {/* Level Selector Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-amber-100">English Level:</span>
                <div className="inline-flex rounded-xl bg-white/20 backdrop-blur-md p-1 border border-white/30">
                  {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onSelectLevel(lvl)}
                      className={`px-3.5 py-1.5 rounded-lg text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                        state.level === lvl
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-white hover:bg-white/15'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-sky-100">
                  {LEVEL_DESCRIPTIONS[state.level].title}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onStartAdventure}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 hover:from-rose-700 hover:to-amber-600 text-white text-base font-bold shadow-lg transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <Plane className="w-5 h-5" />
                {hasProgress ? 'CONTINUE ADVENTURE' : 'START ADVENTURE'}
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onOpenCollection}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                Discovery Collection ({discoveryTotals.factsFound}/105)
              </button>
            </div>
          </div>
        </HeroAirportVisual>

        {/* Journey Progress Strip directly attached below the Hero */}
        <div className="bg-gradient-to-r from-[#FFFDF7] via-[#F4FAFF] to-[#FFF4F6] px-6 sm:px-10 py-5 border-t border-[#E5DCCB]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-sm sm:text-base font-semibold text-slate-700 tabular-nums">
              <span className="inline-flex items-center gap-2 text-slate-900">
                <Compass className="w-4 h-4 text-sky-600" />
                {state.completedMissions.length} / 24 Missions
              </span>
              <span className="inline-flex items-center gap-2 text-slate-900">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                {discoveryTotals.factsFound} / 105 City Facts
              </span>
              <span className="inline-flex items-center gap-2 text-slate-900">
                <Stamp className="w-4 h-4 text-emerald-600" />
                {state.unlockedStamps.length} / 8 Stamps
              </span>
              <span className="inline-flex items-center gap-2 text-rose-800">
                <Trophy className="w-4 h-4 text-amber-500" />
                {totalPoints} Points
              </span>
            </div>

            <div className="flex items-center gap-3 min-w-[220px] lg:w-72">
              <span className="text-xs font-bold text-slate-600 whitespace-nowrap tabular-nums">
                Tour Progress {overallPercent}%
              </span>
              <div className="flex-1 h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 via-teal-500 to-rose-500 transition-all duration-500"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Global Route Map */}
      <WorldRouteMap state={state} onSelectCity={onSelectCityAndEnter} />
    </div>
  );
};
