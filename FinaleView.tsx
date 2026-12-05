import React from 'react';
import { ArrowLeft, CheckCircle2, Lock, Sparkles, Star, Trophy, Volume2 } from 'lucide-react';
import { CITIES_DATA } from '../data';
import { AppState } from '../types/adventure';
import { speakEnglish } from '../utils/audio';
import { HeroAirportVisual } from './CityVisuals';

interface FinaleViewProps {
  state: AppState;
  totalPoints: number;
  onCompleteFinale: () => void;
  onBackToWorld: () => void;
}

const FINALE_PROMPTS = {
  A1: 'I visited cities around the world! My favourite city was ___ because it has ___. Merry Christmas to everyone!',
  A2: 'Across Christmas Airlines, I solved problems in many cities. I learned new words like ___, and I especially loved ___ because ___!',
  B1: 'Using our seven Magic Relics, I believe the true magic of Christmas around the world combines different traditions—for instance ___ and ___. My biggest speaking improvement was ___.',
  B2: 'Reflecting across all eight destinations—from snowy European markets to summer southern coasts—explain how respectful curiosity, negotiation, and shared goodwill unite celebrations globally.',
};

export const FinaleView: React.FC<FinaleViewProps> = ({
  state,
  totalPoints,
  onCompleteFinale,
  onBackToWorld,
}) => {
  const relicsCollected = state.collectedRelics.length;
  const unlocked = relicsCollected >= 7;
  const relicCities = CITIES_DATA.filter((c) => c.magicRelic !== null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToWorld}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-[#E5DCCB] text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Flight Map
        </button>
      </div>

      {/* Grand Finale Storybook Banner */}
      <section className="rounded-3xl border border-rose-200/80 bg-gradient-to-br from-[#FBECEF] via-[#FFFDF7] to-[#FFF8E6] overflow-hidden shadow-sm">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <HeroAirportVisual className="w-full h-full min-h-[240px]" />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Christmas Airlines · Grand Finale Event
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                Save Christmas Around the World!
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Every destination holds a piece of global holiday magic. Collect all 7 Magic Relics—from Paris, Vienna, Lapland, Tokyo, Sydney, Rio de Janeiro, and New York—to ignite Santa’s Around-the-World Sleigh Beacon!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-rose-200/60 pt-4 tabular-nums">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Magic Relics Ready
                </p>
                <p className="font-display text-3xl font-bold text-rose-700">
                  {relicsCollected} / 7
                </p>
              </div>
              <div className="border-l border-rose-200/60 pl-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Total Adventure Score
                </p>
                <p className="font-display text-3xl font-bold text-amber-700">
                  {totalPoints} pts
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 border-t border-rose-200/60 bg-white/75">
          {/* 7 Relics Showcase */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relicCities.map((city) => {
              const relic = city.magicRelic!;
              const owned = state.collectedRelics.includes(relic.id);
              return (
                <div
                  key={relic.id}
                  className={`rounded-2xl border p-4 transition ${
                    owned
                      ? 'bg-white border-emerald-300 shadow-xs animate-gift-reveal'
                      : 'bg-[#FAF6EE]/70 border-slate-200 opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{owned ? relic.emoji : '✨'}</span>
                    {owned ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <p className="font-display font-bold text-base text-slate-900 mt-2">
                    {relic.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{city.name}</p>
                </div>
              );
            })}
          </div>

          {!unlocked ? (
            <div className="rounded-2xl border border-amber-300 bg-[#FFF8E6]/90 p-6 text-center space-y-3">
              <p className="font-display text-xl font-bold text-amber-950">
                Collect {7 - relicsCollected} More Magic Relic
                {7 - relicsCollected === 1 ? '' : 's'} to Activate the Sleigh Beacon!
              </p>
              <p className="text-sm sm:text-base text-amber-900 max-w-2xl mx-auto leading-relaxed">
                Visit each international city hub (Paris, Vienna, Lapland, Tokyo, Sydney, Rio de Janeiro, New York) and tap all 3 hidden festive treasures to restore its Magic Relic.
              </p>
              <button
                type="button"
                onClick={onBackToWorld}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold cursor-pointer shadow-xs"
              >
                Continue Exploring Cities
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-300 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                  <Trophy className="w-4 h-4" />
                  All 7 Magic Relics Restored · Final Speech ({state.level})
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(FINALE_PROMPTS[state.level], state.soundMuted)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Hear Model Prompt
                </button>
              </div>

              <div className="rounded-2xl bg-[#E6F8F5]/75 border border-emerald-200 p-5 text-base font-semibold text-slate-900 leading-relaxed">
                {FINALE_PROMPTS[state.level]}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-sm text-slate-600">
                  Deliver your final Christmas Airlines world speech aloud, then ignite the Global Holiday Beacon!
                </p>

                {state.finaleCompleted ? (
                  <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-sm font-bold">
                    <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                    Christmas Saved Worldwide! (+150 Bonus Points)
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onCompleteFinale}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-sm transition cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Light the Global Sleigh Beacon! (+150 pts)
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
