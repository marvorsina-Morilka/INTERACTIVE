import React, { useState } from 'react';
import {
  Award,
  BookCheck,
  Compass,
  RotateCcw,
  Sparkles,
  Stamp,
  Star,
  Trophy,
} from 'lucide-react';
import { CITIES_DATA } from '../data';
import { getWorldDiscoveryTotals } from '../data/factsIndex';
import { AppState } from '../types/adventure';
import { CityVisualScene } from './CityVisuals';

interface PassportViewProps {
  state: AppState;
  totalPoints: number;
  onSelectCity: (cityId: string) => void;
  onResetProgress: () => void;
  onOpenFinale: () => void;
  onOpenCollection: () => void;
}

export const PassportView: React.FC<PassportViewProps> = ({
  state,
  totalPoints,
  onSelectCity,
  onResetProgress,
  onOpenFinale,
  onOpenCollection,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const discoveryTotals = getWorldDiscoveryTotals(
    state.discoveredFacts,
    state.solvedMysteries
  );

  const totalCheckedVocab = Object.values(state.vocabChecked).reduce(
    (sum, list) => sum + list.length,
    0
  );
  const totalRoundsDone = Object.values(state.roundsCompleted).reduce(
    (sum, rounds) => sum + rounds.length,
    0
  );
  const assessmentValues = Object.values(state.assessments);
  const avgAssessment =
    assessmentValues.length > 0
      ? Math.round(
          assessmentValues.reduce((acc, a) => {
            const s = a.scores;
            return (
              acc +
              s.fluency +
              s.vocabulary +
              s.grammar +
              s.pronunciation +
              s.interaction +
              s.taskAchievement
            );
          }, 0) / assessmentValues.length
        )
      : null;

  const relicCities = CITIES_DATA.filter((c) => c.magicRelic !== null);

  const achievements = [
    {
      id: 'first-flight',
      title: 'First Takeoff',
      desc: 'Complete your first speaking mission',
      earned: state.completedMissions.length >= 1,
    },
    {
      id: 'word-explorer',
      title: 'Festive Word Collector',
      desc: 'Tick off 15+ target vocabulary words or phrases',
      earned: totalCheckedVocab >= 15,
    },
    {
      id: 'dialogue-pro',
      title: 'Four-Round Negotiator',
      desc: 'Practise 12+ progressive dialogue rounds',
      earned: totalRoundsDone >= 12,
    },
    {
      id: 'stamp-collector',
      title: 'Continental Stamp Holder',
      desc: 'Unlock 4+ city passport stamps (all 3 missions per city)',
      earned: state.unlockedStamps.length >= 4,
    },
    {
      id: 'relic-guardian',
      title: 'Magic Relic Guardian',
      desc: 'Gather all 7 Christmas Relics to save the world tour',
      earned: state.collectedRelics.length >= 7,
    },
    {
      id: 'world-champion',
      title: 'Global Christmas Speaker',
      desc: 'Complete all 24 missions across 8 cities',
      earned: state.completedMissions.length >= 24,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Passport Summary Hero */}
      <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-[#FFFDF7] via-[#FFF8E6]/70 to-[#FBECEF]/60 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <Stamp className="w-4 h-4" />
              Christmas Airlines · Official Travel Passport
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
              Your Around-the-World Speaking Record
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Complete all 3 speaking missions in each city to unlock its Passport Stamp, and find all 3 hidden festive treasures in Paris–New York to collect the 7 Magic Relics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {state.collectedRelics.length >= 7 && (
              <button
                type="button"
                onClick={onOpenFinale}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Open Grand Finale
              </button>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-[#E5DCCB] text-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Quest
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-300 rounded-xl px-3 py-2">
                <span className="text-xs font-bold text-rose-900">Clear all saved progress?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Key Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-6 pt-5 border-t border-amber-200/60">
          {[
            { label: 'Missions Done', val: `${state.completedMissions.length} / 24`, icon: Star },
            { label: 'Speaking Points', val: `${totalPoints} pts`, icon: Trophy },
            { label: 'City Stamps', val: `${state.unlockedStamps.length} / 8`, icon: Stamp },
            { label: 'Magic Relics', val: `${state.collectedRelics.length} / 7`, icon: Sparkles },
            { label: 'Words Practised', val: `${totalCheckedVocab}`, icon: BookCheck },
            {
              label: 'Avg Self/Teacher',
              val: avgAssessment !== null ? `${avgAssessment} / 30` : '—',
              icon: Award,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="tabular-nums">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                  <Icon className="w-3.5 h-3.5 text-amber-600" />
                  <span>{stat.label}</span>
                </div>
                <p className="font-display text-2xl font-bold text-slate-900 mt-1">{stat.val}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 City Landscape Passport Stamps */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Destination Passport Stamps (8 Cities)
          </h3>
          <span className="text-sm font-medium text-slate-500">
            Click any landscape stamp card to open its missions
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CITIES_DATA.map((city) => {
            const stamped = state.unlockedStamps.includes(city.id);
            const doneInCity = city.missions.filter((m) =>
              state.completedMissions.includes(m.id)
            ).length;

            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city.id)}
                className={`group text-left rounded-3xl border overflow-hidden transition cursor-pointer shadow-xs flex flex-col justify-between ${
                  stamped
                    ? 'bg-gradient-to-b from-[#E6F8F5]/70 to-white border-emerald-300 hover:border-emerald-400'
                    : 'bg-white border-[#E5DCCB] hover:border-sky-300'
                }`}
              >
                <div>
                  <CityVisualScene
                    cityId={city.id}
                    cityName={city.name}
                    aspectClass="aspect-[16/10]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <div
                        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-[11px] font-bold tabular-nums shadow-sm ${
                          stamped
                            ? 'border-emerald-300 bg-emerald-600 text-white -rotate-6'
                            : 'border-white/70 bg-slate-900/45 text-white backdrop-blur-sm'
                        }`}
                      >
                        {stamped ? 'STAMP' : `${doneInCity}/3`}
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-semibold text-amber-200">{city.country}</p>
                      <h4 className="font-display text-xl font-bold leading-tight">{city.name}</h4>
                    </div>
                  </CityVisualScene>

                  <div className="p-4 space-y-1.5">
                    <p className="text-sm font-bold text-slate-900">{city.stampTitle}</p>
                    <p className="text-xs text-slate-600 italic leading-snug">
                      “{city.stampMotto}”
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className={stamped ? 'text-emerald-700' : 'text-slate-600'}>
                    {doneInCity} / 3 missions
                  </span>
                  <span className="text-sky-700 inline-flex items-center gap-1 group-hover:underline">
                    Fly here <Compass className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Magic Relics & Speaking Achievements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              7 Magic Relics Collection
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Find all 3 hidden festive items inside each international stop (Paris through New York) to unlock its relic.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {relicCities.map((city) => {
              const relic = city.magicRelic!;
              const owned = state.collectedRelics.includes(relic.id);
              return (
                <div
                  key={relic.id}
                  className={`rounded-2xl border p-3.5 flex items-start gap-3 ${
                    owned
                      ? 'bg-[#FFF8E6]/80 border-amber-300 text-slate-900'
                      : 'bg-[#FAF6EE]/60 border-slate-200 text-slate-500'
                  }`}
                >
                  <span className="text-2xl shrink-0">{owned ? relic.emoji : '🔒'}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">
                      {owned ? relic.name : `${city.name} Relic`}
                    </p>
                    <p className="text-xs leading-snug mt-0.5">
                      {owned ? relic.power : `Find 3 hidden items in ${city.name} to unlock.`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-6 shadow-sm space-y-4">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Speaking & Vocabulary Achievements
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Milestones earned from real conversation practice, vocabulary tracking, and city missions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`rounded-2xl border p-3.5 flex items-start gap-3 ${
                  ach.earned
                    ? 'bg-[#EAF5FF]/80 border-sky-300 text-slate-900'
                    : 'bg-[#FAF6EE]/60 border-slate-200 text-slate-500'
                }`}
              >
                <Award
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    ach.earned ? 'text-sky-700' : 'text-slate-300'
                  }`}
                />
                <div>
                  <p className="text-sm font-bold">{ach.title}</p>
                  <p className="text-xs leading-snug mt-0.5">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* City Facts & Explorer Badges Snapshot */}
      <section className="rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-[#F2EEFF] via-[#FFFDF7] to-[#EAF5FF] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            World Christmas Discovery Collection
          </p>
          <h3 className="font-display text-xl font-bold text-slate-900">
            {discoveryTotals.factsFound} / {discoveryTotals.totalFacts} City Facts ·{' '}
            {discoveryTotals.mysteriesSolved} / {discoveryTotals.totalMysteries} Secrets ·{' '}
            {discoveryTotals.citiesFullyExplored} / {discoveryTotals.totalCities} Full Explorer Cities
          </h3>
          <p className="text-sm text-slate-600">
            Unlock every 5 facts in a destination to earn City Explorer Badge tiers and fill your global album.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCollection}
          className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer whitespace-nowrap"
        >
          <Compass className="w-4 h-4" />
          Open Discovery Collection
        </button>
      </section>
    </div>
  );
};
