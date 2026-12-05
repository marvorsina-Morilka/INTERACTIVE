import { CityDiscoveryData, FactCategory } from '../types/adventure';
import { PARIS_VIENNA_DISCOVERY } from './factsParisVienna';
import { LAPLAND_TOKYO_DISCOVERY } from './factsLaplandTokyo';
import { SYDNEY_RIO_DISCOVERY } from './factsSydneyRio';
import { NEW_YORK_DISCOVERY } from './factsNewYork';

export const CITY_DISCOVERY_DATA: CityDiscoveryData[] = [
  ...PARIS_VIENNA_DISCOVERY,
  ...LAPLAND_TOKYO_DISCOVERY,
  ...SYDNEY_RIO_DISCOVERY,
  ...NEW_YORK_DISCOVERY,
];

export const DISCOVERY_CITY_IDS = CITY_DISCOVERY_DATA.map((c) => c.cityId);

export function getCityDiscoveryData(cityId: string): CityDiscoveryData | undefined {
  return CITY_DISCOVERY_DATA.find((c) => c.cityId === cityId);
}

export const FACT_CATEGORY_META: Record<
  FactCategory,
  { label: string; labelUa: string; emoji: string; chipClass: string }
> = {
  history: {
    label: 'History & Landmarks',
    labelUa: 'Історія та місця',
    emoji: '🏛️',
    chipClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  christmas: {
    label: 'Christmas & Traditions',
    labelUa: 'Різдво та традиції',
    emoji: '🎄',
    chipClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  unusual: {
    label: 'Surprising & Unusual',
    labelUa: 'Незвичайні факти',
    emoji: '✨',
    chipClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  food: {
    label: 'Food & Holiday Treats',
    labelUa: 'Їжа та солодощі',
    emoji: '🍰',
    chipClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
};

export interface CityDiscoveryProgress {
  factsFound: number;
  totalFacts: number;
  mysteriesSolved: number;
  totalMysteries: number;
  badgeTiersEarned: number; // 0, 1 (5+), 2 (10+), 3 (15/15)
  hasPrimaryBadge: boolean; // at least 5 facts
  isCityFullyExplored: boolean; // 15/15 facts + 3/3 mysteries + City Explorer Badge
}

export function getCityDiscoveryProgress(
  cityId: string,
  discoveredFacts: string[],
  solvedMysteries: string[]
): CityDiscoveryProgress {
  const city = getCityDiscoveryData(cityId);
  if (!city) {
    return {
      factsFound: 0,
      totalFacts: 0,
      mysteriesSolved: 0,
      totalMysteries: 0,
      badgeTiersEarned: 0,
      hasPrimaryBadge: false,
      isCityFullyExplored: false,
    };
  }
  const factsFound = city.facts.filter((f) => discoveredFacts.includes(f.id)).length;
  const mysteriesSolved = city.mysteries.filter((m) => solvedMysteries.includes(m.id)).length;
  const badgeTiersEarned = Math.floor(factsFound / 5);
  return {
    factsFound,
    totalFacts: city.facts.length,
    mysteriesSolved,
    totalMysteries: city.mysteries.length,
    badgeTiersEarned,
    hasPrimaryBadge: badgeTiersEarned >= 1,
    isCityFullyExplored:
      factsFound >= city.facts.length && mysteriesSolved >= city.mysteries.length && badgeTiersEarned >= 3,
  };
}

export function getWorldDiscoveryTotals(discoveredFacts: string[], solvedMysteries: string[]) {
  let totalFacts = 0;
  let factsFound = 0;
  let totalMysteries = 0;
  let mysteriesSolved = 0;
  let badgeTiersEarned = 0;
  let citiesFullyExplored = 0;

  for (const city of CITY_DISCOVERY_DATA) {
    const p = getCityDiscoveryProgress(city.cityId, discoveredFacts, solvedMysteries);
    totalFacts += p.totalFacts;
    factsFound += p.factsFound;
    totalMysteries += p.totalMysteries;
    mysteriesSolved += p.mysteriesSolved;
    badgeTiersEarned += p.badgeTiersEarned;
    if (p.isCityFullyExplored) {
      citiesFullyExplored += 1;
    }
  }

  return {
    factsFound,
    totalFacts,
    mysteriesSolved,
    totalMysteries,
    badgeTiersEarned,
    maxBadgeTiers: CITY_DISCOVERY_DATA.length * 3,
    citiesFullyExplored,
    totalCities: CITY_DISCOVERY_DATA.length,
    isWorldCollectionComplete: citiesFullyExplored === CITY_DISCOVERY_DATA.length,
  };
}
