import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lock,
  Sparkles,
  Trophy,
  Volume2,
} from 'lucide-react';
import { CITIES_DATA } from '../data';
import {
  CITY_DISCOVERY_DATA,
  FACT_CATEGORY_META,
  getCityDiscoveryProgress,
  getWorldDiscoveryTotals,
} from '../data/factsIndex';
import { AppState, FactCategory } from '../types/adventure';
import { speakEnglish } from '../utils/audio';
import { CityVisualScene } from './CityVisuals';
import { FactIllustration } from './FactIllustration';

interface WorldCollectionViewProps {
  state: AppState;
  onOpenCityDiscovery: (cityId: string) => void;
}

export const WorldCollectionView: React.FC<WorldCollectionViewProps> = ({
  state,
  onOpenCityDiscovery,
}) => {
  const [filterCityId, setFilterCityId] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | FactCategory>('all');

  const totals = getWorldDiscoveryTotals(state.discoveredFacts, state.solvedMysteries);

  const visibleCities =
    filterCityId === 'all'
      ? CITY_DISCOVERY_DATA
      : CITY_DISCOVERY_DATA.filter((c) => c.cityId === filterCityId);

  return (
    <div className="space-y-8">
      {/* 1. World Discovery Collection Hero */}
      <section
        className={`rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6 ${
          totals.isWorldCollectionComplete
            ? 'border-emerald-300 bg-gradient-to-br from-[#E6F8F5] via-[#FFFDF7] to-[#FFF8E6]'
            : 'border-indigo-200/80 bg-gradient-to-br from-[#F2EEFF] via-[#FFFDF7] to-[#EAF5FF]'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              WORLD CHRISTMAS DISCOVERY COLLECTION · 7 Destinations
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
              {totals.isWorldCollectionComplete
                ? 'Master Explorer! World Christmas Discovery Collection Unlocked!'
                : 'Collect 15 Facts, 3 Christmas Secrets & Explorer Badges'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Every 5 facts you unlock in a city earns an Explorer Badge tier (5, 10, and 15 facts). Complete all 15 facts and 3 Christmas Secrets across all 7 destinations to finish your global travel magazine!
            </p>
          </div>

          <div
            className={`shrink-0 rounded-2xl border px-6 py-4 text-center ${
              totals.isWorldCollectionComplete
                ? 'bg-emerald-700 border-emerald-800 text-white shadow-sm'
                : 'bg-white border-[#E5DCCB] text-slate-900 shadow-xs'
            }`}
          >
            <Trophy
              className={`w-7 h-7 mx-auto mb-1 ${
                totals.isWorldCollectionComplete ? 'text-amber-300' : 'text-amber-500'
              }`}
            />
            <p className="font-display text-xl font-bold tabular-nums">
              {totals.citiesFullyExplored} / {totals.totalCities} Cities
            </p>
            <p className="text-xs font-semibold opacity-85">
              {totals.isWorldCollectionComplete ? 'Collection Complete!' : 'Fully Explored'}
            </p>
          </div>
        </div>

        {/* Clean Unboxed Global Counters Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-indigo-100 pt-5">
          <div className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Facts Discovered
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
              {totals.factsFound} / {totals.totalFacts}
            </p>
          </div>
          <div className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Secrets Solved
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-rose-700 mt-0.5">
              {totals.mysteriesSolved} / {totals.totalMysteries}
            </p>
          </div>
          <div className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Explorer Tiers
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-700 mt-0.5">
              {totals.badgeTiersEarned} / {totals.maxBadgeTiers}
            </p>
          </div>
          <div className="tabular-nums">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Reading Level
            </span>
            <p className="font-display text-2xl sm:text-3xl font-bold text-sky-700 mt-0.5">
              CEFR {state.level}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Landscape Destinations Discovery Cards */}
      <section className="space-y-4">
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Destination Discovery Progress (7 Cities)
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CITY_DISCOVERY_DATA.map((cityData) => {
            const city = CITIES_DATA.find((c) => c.id === cityData.cityId);
            const prog = getCityDiscoveryProgress(
              cityData.cityId,
              state.discoveredFacts,
              state.solvedMysteries
            );

            return (
              <div
                key={cityData.cityId}
                className={`rounded-3xl border overflow-hidden flex flex-col justify-between shadow-xs transition ${
                  prog.isCityFullyExplored
                    ? 'bg-gradient-to-b from-[#E6F8F5]/70 to-white border-emerald-300'
                    : 'bg-white border-[#E5DCCB]'
                }`}
              >
                <div>
                  <CityVisualScene
                    cityId={cityData.cityId}
                    cityName={city?.name ?? cityData.cityId}
                    aspectClass="aspect-[16/10]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <p className="text-xs font-semibold text-amber-200">{city?.country}</p>
                        <h4 className="font-display text-xl font-bold leading-tight">
                          {city?.name}
                        </h4>
                      </div>
                      {prog.isCityFullyExplored ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          100%
                        </span>
                      ) : (
                        <span className="text-xs font-bold tabular-nums bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                          Tier {prog.badgeTiersEarned}/3
                        </span>
                      )}
                    </div>
                  </CityVisualScene>

                  <div className="p-4 space-y-3">
                    <p className="text-sm font-bold text-slate-900">{cityData.badgeTitle}</p>

                    <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                      <span>
                        Facts: <strong className="text-slate-900">{prog.factsFound}/15</strong>
                      </span>
                      <span>·</span>
                      <span>
                        Secrets:{' '}
                        <strong className="text-slate-900">{prog.mysteriesSolved}/3</strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3].map((tier) => (
                        <span
                          key={tier}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                            prog.badgeTiersEarned >= tier
                              ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                              : 'bg-[#FFFDF7] border-slate-200 text-slate-400'
                          }`}
                        >
                          <Award className="w-3.5 h-3.5" />
                          {tier * 5}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => onOpenCityDiscovery(cityData.cityId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    Open {city?.name} Edition
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Collectible Album Showcase */}
      <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 sm:p-7 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Collectible Discovery Cards ({totals.factsFound} / {totals.totalFacts} Unlocked)
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Browse every fact and Christmas Secret you have unlocked at CEFR Level {state.level}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <select
              value={filterCityId}
              onChange={(e) => setFilterCityId(e.target.value)}
              aria-label="Filter collection by city"
              className="rounded-xl border border-[#E5DCCB] bg-[#FFFDF7] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800"
            >
              <option value="all">All 7 Cities</option>
              {CITY_DISCOVERY_DATA.map((cd) => {
                const city = CITIES_DATA.find((c) => c.id === cd.cityId);
                return (
                  <option key={cd.cityId} value={cd.cityId}>
                    {city?.name}
                  </option>
                );
              })}
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as 'all' | FactCategory)}
              aria-label="Filter collection by category"
              className="rounded-xl border border-[#E5DCCB] bg-[#FFFDF7] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800"
            >
              <option value="all">All Categories</option>
              <option value="history">History & Landmarks</option>
              <option value="christmas">Christmas & Traditions</option>
              <option value="unusual">Surprising & Unusual</option>
              <option value="food">Food & Treats</option>
            </select>
          </div>
        </div>

        <div className="space-y-8">
          {visibleCities.map((cityData) => {
            const city = CITIES_DATA.find((c) => c.id === cityData.cityId);
            const factsToShow =
              filterCategory === 'all'
                ? cityData.facts
                : cityData.facts.filter((f) => f.category === filterCategory);

            return (
              <div key={cityData.cityId} className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    {city?.name} · {city?.country}
                  </h4>
                  <button
                    type="button"
                    onClick={() => onOpenCityDiscovery(cityData.cityId)}
                    className="text-xs sm:text-sm font-bold text-sky-700 hover:underline cursor-pointer"
                  >
                    Open {city?.name} Gallery →
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {factsToShow.map((fact) => {
                    const unlocked = state.discoveredFacts.includes(fact.id);
                    const meta = FACT_CATEGORY_META[fact.category];
                    if (!unlocked) {
                      return (
                        <div
                          key={fact.id}
                          className="rounded-2xl border border-dashed border-slate-200 bg-[#FAF6EE]/60 p-4 flex items-center justify-between gap-3 text-slate-500"
                        >
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold uppercase tracking-wider block">
                              {meta.emoji} {meta.label}
                            </span>
                            <p className="text-sm font-bold text-slate-600 truncate mt-0.5">
                              {fact.title}
                            </p>
                          </div>
                          <Lock className="w-4 h-4 shrink-0" />
                        </div>
                      );
                    }

                    return (
                      <div
                        key={fact.id}
                        className="rounded-2xl border border-emerald-200 bg-[#F3FBF7]/75 p-4 space-y-3"
                      >
                        <FactIllustration
                          motif={fact.motif}
                          cityId={cityData.cityId}
                          factId={fact.id}
                          title={fact.title}
                          className="w-full aspect-[16/10] rounded-xl border border-white shadow-xs"
                        />
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                              {meta.emoji} {meta.label}
                            </span>
                            <h5 className="font-display text-base font-bold text-slate-900">
                              {fact.title}
                            </h5>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              speakEnglish(fact.byLevel[state.level].englishFact, state.soundMuted)
                            }
                            aria-label="Listen to unlocked fact"
                            className="p-2 rounded-lg bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100 shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {fact.byLevel[state.level].englishFact}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Mysteries mini-row for this city */}
                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  {cityData.mysteries.map((m, idx) => {
                    const solved = state.solvedMysteries.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        className={`rounded-2xl border px-4 py-3 text-sm flex items-start gap-2.5 ${
                          solved
                            ? 'bg-[#FBECEF]/60 border-rose-200 text-slate-800'
                            : 'bg-[#FAF6EE]/60 border-slate-200 text-slate-500'
                        }`}
                      >
                        <HelpCircle
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            solved ? 'text-rose-600' : 'text-slate-300'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-xs">
                            Secret #{idx + 1} {solved ? '· Solved ✓' : '· Locked'}
                          </p>
                          <p className="text-xs sm:text-sm leading-snug mt-0.5">
                            {solved
                              ? m.revealedFactByLevel[state.level]
                              : `Crack Secret #${idx + 1} in ${city?.name} to unlock.`}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
