import { CITIES_BASE } from './citiesBase';
import { LONDON_PARIS_MISSIONS } from './missionsLondonParis';
import { RIO_NEWYORK_MISSIONS } from './missionsRioNewYork';
import { TOKYO_SYDNEY_MISSIONS } from './missionsTokyoSydney';
import { VIENNA_LAPLAND_MISSIONS } from './missionsViennaLapland';
import { CefrLevel, CityData, MissionData } from '../types/adventure';

export const ALL_MISSIONS: MissionData[] = [
  ...LONDON_PARIS_MISSIONS,
  ...VIENNA_LAPLAND_MISSIONS,
  ...TOKYO_SYDNEY_MISSIONS,
  ...RIO_NEWYORK_MISSIONS,
];

export const CITIES_DATA: CityData[] = CITIES_BASE.map((base) => ({
  ...base,
  missions: ALL_MISSIONS.filter((m) => m.cityId === base.id),
}));

export function getCityById(cityId: string): CityData {
  return CITIES_DATA.find((c) => c.id === cityId) ?? CITIES_DATA[0];
}

export function getMissionById(missionId: string): MissionData {
  return ALL_MISSIONS.find((m) => m.id === missionId) ?? ALL_MISSIONS[0];
}

export const LEVEL_VOCAB_TARGETS: Record<
  CefrLevel,
  { words: number; expressions: number; label: string }
> = {
  A1: { words: 3, expressions: 0, label: 'Use 3 simple target words' },
  A2: { words: 5, expressions: 0, label: 'Use 5 target words' },
  B1: { words: 6, expressions: 2, label: 'Use 6 topic words + 2 useful expressions' },
  B2: { words: 8, expressions: 3, label: 'Use 8 advanced words + 3 natural expressions' },
};

export const LEVEL_DESCRIPTIONS: Record<
  CefrLevel,
  { badge: string; title: string; supportSummary: string }
> = {
  A1: {
    badge: 'A1 Starter',
    title: 'Full Sentence Models',
    supportSummary: 'Complete simple sentences, gentle Ukrainian hints, and 3-word speaking goals.',
  },
  A2: {
    badge: 'A2 Elementary',
    title: 'Sentence Starters',
    supportSummary: 'Helpful sentence starters, everyday travel phrases, and 5-word goals.',
  },
  B1: {
    badge: 'B1 Intermediate',
    title: 'Speaking Prompts',
    supportSummary: 'Communicative cues, negotiation challenges, 6 words + 2 expressions.',
  },
  B2: {
    badge: 'B2 Upper-Intermediate',
    title: 'Independent Strategy',
    supportSummary: 'Register & negotiation objectives, nuanced follow-ups, 8 words + 3 expressions.',
  },
};
