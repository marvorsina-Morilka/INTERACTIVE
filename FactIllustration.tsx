import React from 'react';
import { FactMotif } from '../types/adventure';
import heroAirportImg from '../assets/images/hero_christmas_airport_1796490388500.jpg';
import londonImg from '../assets/images/city_london_christmas_1796490388635.jpg';
import parisImg from '../assets/images/city_paris_christmas_1796490388774.jpg';
import viennaImg from '../assets/images/city_vienna_christmas_1796490916583.jpg';
import laplandImg from '../assets/images/city_lapland_christmas_1796490388848.jpg';
import tokyoImg from '../assets/images/city_tokyo_christmas_1796490389857.jpg';
import sydneyImg from '../assets/images/city_sydney_christmas_1796490915945.jpg';
import rioImg from '../assets/images/city_rio_christmas_1796490916372.jpg';
import newYorkImg from '../assets/images/city_new_york_christmas_1796490390212.jpg';
import historicLandmarksImg from '../assets/images/story_historic_landmarks_1796491064030.jpg';
import christmasMarketImg from '../assets/images/story_christmas_market_1796491064720.jpg';
import festiveTreatsImg from '../assets/images/story_festive_treats_1796491065140.jpg';
import winterLightsImg from '../assets/images/story_winter_lights_1796491065254.jpg';
import mysteryVaultImg from '../assets/images/story_mystery_vault_1796491065896.jpg';
import speakingStageImg from '../assets/images/story_speaking_stage_1796491066308.jpg';
import parisLouvreImg from '../assets/images/scene_paris_louvre_1796491424584.jpg';
import viennaPalaceImg from '../assets/images/scene_vienna_palace_1796491424531.jpg';
import laplandAuroraImg from '../assets/images/scene_lapland_aurora_1796491425241.jpg';
import tokyoShibuyaImg from '../assets/images/scene_tokyo_shibuya_1796491425641.jpg';
import sydneyBondiImg from '../assets/images/scene_sydney_bondi_1796491426680.jpg';
import rioCopacabanaImg from '../assets/images/scene_rio_copacabana_1796491426702.jpg';

interface FactIllustrationProps {
  motif: FactMotif;
  cityId?: string;
  factId?: string;
  title?: string;
  className?: string;
}

const CITY_IMAGES: Record<string, string> = {
  london: londonImg,
  paris: parisImg,
  vienna: viennaImg,
  lapland: laplandImg,
  tokyo: tokyoImg,
  sydney: sydneyImg,
  rio: rioImg,
  'new-york': newYorkImg,
};

interface ArtSpec {
  src: string;
  focalClass: string;
  tintOverlay: string;
}

const MOTIF_ART_MAP: Record<FactMotif, ArtSpec> = {
  // Paris
  eiffel: {
    src: parisImg,
    focalClass: 'object-center',
    tintOverlay: 'from-rose-900/10 via-transparent to-amber-400/10',
  },
  louvre: {
    src: parisLouvreImg,
    focalClass: 'object-center',
    tintOverlay: 'from-sky-900/10 via-transparent to-amber-400/10',
  },
  'notre-dame': {
    src: historicLandmarksImg,
    focalClass: 'object-left',
    tintOverlay: 'from-indigo-900/15 via-transparent to-rose-400/10',
  },
  'champs-lights': {
    src: winterLightsImg,
    focalClass: 'object-center',
    tintOverlay: 'from-amber-900/10 via-transparent to-rose-500/10',
  },
  lafayette: {
    src: christmasMarketImg,
    focalClass: 'object-left scale-105',
    tintOverlay: 'from-pink-900/10 via-transparent to-amber-300/10',
  },
  'french-dessert': {
    src: festiveTreatsImg,
    focalClass: 'object-left',
    tintOverlay: 'from-amber-900/10 via-transparent to-rose-400/10',
  },

  // Vienna
  market: {
    src: christmasMarketImg,
    focalClass: 'object-right',
    tintOverlay: 'from-rose-900/10 via-transparent to-amber-400/10',
  },
  palace: {
    src: viennaPalaceImg,
    focalClass: 'object-top',
    tintOverlay: 'from-amber-900/10 via-transparent to-indigo-400/10',
  },
  cathedral: {
    src: viennaImg,
    focalClass: 'object-right',
    tintOverlay: 'from-indigo-900/15 via-transparent to-amber-300/10',
  },
  kaffeehaus: {
    src: viennaPalaceImg,
    focalClass: 'object-bottom scale-105',
    tintOverlay: 'from-amber-900/15 via-transparent to-sky-400/10',
  },
  'krampus-legend': {
    src: mysteryVaultImg,
    focalClass: 'object-center',
    tintOverlay: 'from-rose-900/15 via-transparent to-indigo-400/10',
  },
  'austrian-cookies': {
    src: festiveTreatsImg,
    focalClass: 'object-center scale-105',
    tintOverlay: 'from-amber-900/10 via-transparent to-rose-300/10',
  },

  // Lapland
  'lapland-village': {
    src: laplandImg,
    focalClass: 'object-center',
    tintOverlay: 'from-sky-900/10 via-transparent to-emerald-400/10',
  },
  'arctic-circle': {
    src: laplandAuroraImg,
    focalClass: 'object-left',
    tintOverlay: 'from-cyan-900/10 via-transparent to-indigo-400/10',
  },
  aurora: {
    src: laplandAuroraImg,
    focalClass: 'object-top',
    tintOverlay: 'from-emerald-900/10 via-transparent to-sky-400/15',
  },
  reindeer: {
    src: laplandAuroraImg,
    focalClass: 'object-center scale-105',
    tintOverlay: 'from-amber-900/10 via-transparent to-sky-400/10',
  },
  sauna: {
    src: laplandAuroraImg,
    focalClass: 'object-right scale-105',
    tintOverlay: 'from-orange-900/10 via-transparent to-amber-300/10',
  },
  'finnish-food': {
    src: festiveTreatsImg,
    focalClass: 'object-bottom',
    tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10',
  },

  // Tokyo
  'tokyo-tower': {
    src: tokyoImg,
    focalClass: 'object-center',
    tintOverlay: 'from-rose-900/10 via-transparent to-sky-400/10',
  },
  shibuya: {
    src: tokyoShibuyaImg,
    focalClass: 'object-left',
    tintOverlay: 'from-indigo-900/10 via-transparent to-rose-400/10',
  },
  'japanese-lights': {
    src: tokyoShibuyaImg,
    focalClass: 'object-center',
    tintOverlay: 'from-sky-900/10 via-transparent to-indigo-400/10',
  },
  'kfc-cake': {
    src: tokyoShibuyaImg,
    focalClass: 'object-right scale-105',
    tintOverlay: 'from-rose-900/10 via-transparent to-amber-400/10',
  },
  'new-year': {
    src: tokyoImg,
    focalClass: 'object-right',
    tintOverlay: 'from-amber-900/10 via-transparent to-rose-400/10',
  },

  // Sydney
  'opera-house': {
    src: sydneyImg,
    focalClass: 'object-left',
    tintOverlay: 'from-sky-900/10 via-transparent to-amber-300/10',
  },
  'harbour-bridge': {
    src: sydneyImg,
    focalClass: 'object-right',
    tintOverlay: 'from-cyan-900/10 via-transparent to-sky-300/10',
  },
  'bondi-summer': {
    src: sydneyBondiImg,
    focalClass: 'object-right',
    tintOverlay: 'from-amber-500/10 via-transparent to-cyan-400/10',
  },
  'aussie-feast': {
    src: sydneyBondiImg,
    focalClass: 'object-left scale-105',
    tintOverlay: 'from-rose-900/10 via-transparent to-emerald-400/10',
  },

  // Rio de Janeiro
  redeemer: {
    src: rioCopacabanaImg,
    focalClass: 'object-right',
    tintOverlay: 'from-emerald-900/10 via-transparent to-amber-400/10',
  },
  sugarloaf: {
    src: rioImg,
    focalClass: 'object-left',
    tintOverlay: 'from-teal-900/10 via-transparent to-rose-400/10',
  },
  'lagoa-tree': {
    src: rioImg,
    focalClass: 'object-right',
    tintOverlay: 'from-sky-900/10 via-transparent to-amber-400/10',
  },
  'brazil-feast': {
    src: rioCopacabanaImg,
    focalClass: 'object-bottom',
    tintOverlay: 'from-amber-900/10 via-transparent to-emerald-400/10',
  },

  // New York
  rockefeller: {
    src: newYorkImg,
    focalClass: 'object-center',
    tintOverlay: 'from-sky-900/10 via-transparent to-amber-400/10',
  },
  'central-park': {
    src: laplandImg,
    focalClass: 'object-left',
    tintOverlay: 'from-emerald-900/10 via-transparent to-sky-400/10',
  },
  'times-square': {
    src: winterLightsImg,
    focalClass: 'object-center scale-105',
    tintOverlay: 'from-indigo-900/15 via-transparent to-rose-400/10',
  },
  'statue-liberty': {
    src: speakingStageImg,
    focalClass: 'object-left',
    tintOverlay: 'from-teal-900/10 via-transparent to-amber-400/10',
  },
  broadway: {
    src: christmasMarketImg,
    focalClass: 'object-left',
    tintOverlay: 'from-rose-900/15 via-transparent to-amber-400/15',
  },
};

/**
 * Per-city diverse visual rotation so consecutive facts & mysteries inside
 * every city show genuinely varied 3D artwork rather than repeating the same picture.
 */
const CITY_POOL_IMAGES: Record<string, ArtSpec[]> = {
  paris: [
    { src: parisImg, focalClass: 'object-center', tintOverlay: 'from-rose-900/10 via-transparent to-amber-400/10' },
    { src: parisLouvreImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-amber-400/10' },
    { src: historicLandmarksImg, focalClass: 'object-left', tintOverlay: 'from-indigo-900/10 via-transparent to-rose-300/10' },
    { src: winterLightsImg, focalClass: 'object-center', tintOverlay: 'from-amber-900/10 via-transparent to-rose-400/10' },
    { src: festiveTreatsImg, focalClass: 'object-left', tintOverlay: 'from-amber-900/10 via-transparent to-rose-300/10' },
    { src: christmasMarketImg, focalClass: 'object-left', tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10' },
  ],
  vienna: [
    { src: viennaPalaceImg, focalClass: 'object-top', tintOverlay: 'from-amber-900/10 via-transparent to-indigo-300/10' },
    { src: viennaImg, focalClass: 'object-right', tintOverlay: 'from-indigo-900/10 via-transparent to-amber-300/10' },
    { src: christmasMarketImg, focalClass: 'object-right', tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10' },
    { src: viennaPalaceImg, focalClass: 'object-bottom scale-105', tintOverlay: 'from-amber-900/15 via-transparent to-sky-300/10' },
    { src: historicLandmarksImg, focalClass: 'object-right', tintOverlay: 'from-indigo-900/10 via-transparent to-amber-300/10' },
    { src: festiveTreatsImg, focalClass: 'object-center', tintOverlay: 'from-amber-900/10 via-transparent to-rose-300/10' },
  ],
  lapland: [
    { src: laplandImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-emerald-400/10' },
    { src: laplandAuroraImg, focalClass: 'object-top', tintOverlay: 'from-emerald-900/10 via-transparent to-sky-400/15' },
    { src: laplandAuroraImg, focalClass: 'object-left scale-105', tintOverlay: 'from-cyan-900/10 via-transparent to-indigo-300/10' },
    { src: laplandAuroraImg, focalClass: 'object-right scale-105', tintOverlay: 'from-amber-900/10 via-transparent to-sky-300/10' },
    { src: christmasMarketImg, focalClass: 'object-center', tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10' },
    { src: speakingStageImg, focalClass: 'object-left', tintOverlay: 'from-sky-900/10 via-transparent to-rose-300/10' },
  ],
  tokyo: [
    { src: tokyoImg, focalClass: 'object-center', tintOverlay: 'from-rose-900/10 via-transparent to-sky-400/10' },
    { src: tokyoShibuyaImg, focalClass: 'object-left', tintOverlay: 'from-indigo-900/10 via-transparent to-rose-400/10' },
    { src: tokyoShibuyaImg, focalClass: 'object-right scale-105', tintOverlay: 'from-rose-900/10 via-transparent to-amber-400/10' },
    { src: winterLightsImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-indigo-300/10' },
    { src: speakingStageImg, focalClass: 'object-center', tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10' },
    { src: mysteryVaultImg, focalClass: 'object-right', tintOverlay: 'from-amber-900/10 via-transparent to-sky-300/10' },
  ],
  sydney: [
    { src: sydneyImg, focalClass: 'object-left', tintOverlay: 'from-sky-900/10 via-transparent to-amber-300/10' },
    { src: sydneyBondiImg, focalClass: 'object-right', tintOverlay: 'from-amber-500/10 via-transparent to-cyan-400/10' },
    { src: sydneyImg, focalClass: 'object-right scale-105', tintOverlay: 'from-cyan-900/10 via-transparent to-sky-300/10' },
    { src: sydneyBondiImg, focalClass: 'object-left scale-105', tintOverlay: 'from-rose-900/10 via-transparent to-emerald-400/10' },
    { src: speakingStageImg, focalClass: 'object-left', tintOverlay: 'from-sky-900/10 via-transparent to-amber-300/10' },
    { src: heroAirportImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-amber-300/10' },
  ],
  rio: [
    { src: rioImg, focalClass: 'object-center', tintOverlay: 'from-teal-900/10 via-transparent to-amber-400/10' },
    { src: rioCopacabanaImg, focalClass: 'object-right', tintOverlay: 'from-emerald-900/10 via-transparent to-amber-400/10' },
    { src: rioImg, focalClass: 'object-left scale-105', tintOverlay: 'from-sky-900/10 via-transparent to-rose-400/10' },
    { src: rioCopacabanaImg, focalClass: 'object-left scale-105', tintOverlay: 'from-amber-900/10 via-transparent to-emerald-400/10' },
    { src: sydneyBondiImg, focalClass: 'object-left', tintOverlay: 'from-amber-900/10 via-transparent to-teal-300/10' },
    { src: mysteryVaultImg, focalClass: 'object-center', tintOverlay: 'from-amber-900/10 via-transparent to-rose-300/10' },
  ],
  'new-york': [
    { src: newYorkImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-amber-400/10' },
    { src: winterLightsImg, focalClass: 'object-center', tintOverlay: 'from-indigo-900/15 via-transparent to-rose-400/10' },
    { src: christmasMarketImg, focalClass: 'object-left', tintOverlay: 'from-rose-900/10 via-transparent to-amber-300/10' },
    { src: festiveTreatsImg, focalClass: 'object-right', tintOverlay: 'from-amber-900/10 via-transparent to-rose-300/10' },
    { src: heroAirportImg, focalClass: 'object-center', tintOverlay: 'from-sky-900/10 via-transparent to-amber-300/10' },
    { src: mysteryVaultImg, focalClass: 'object-left', tintOverlay: 'from-amber-900/10 via-transparent to-indigo-300/10' },
  ],
};

function pickFactNumericIndex(factId?: string): number | null {
  if (!factId) return null;
  const match = factId.match(/(\d+)$/);
  return match ? Math.max(0, parseInt(match[1], 10) - 1) : null;
}

export const MYSTERY_VAULT_IMAGE = mysteryVaultImg;

export const FactIllustration: React.FC<FactIllustrationProps> = ({
  motif,
  cityId,
  factId,
  title,
  className,
}) => {
  const numIdx = pickFactNumericIndex(factId);
  const cityPool = cityId ? CITY_POOL_IMAGES[cityId] : undefined;

  let spec: ArtSpec | undefined;
  if (factId?.includes('-m') && cityPool && numIdx !== null) {
    // Mysteries inside each city get 3 strictly distinct images (indices 1, 3, 5)
    spec = cityPool[(numIdx * 2 + 1) % cityPool.length];
  } else if (numIdx !== null && cityPool && numIdx > 0 && numIdx % 2 === 1) {
    // Alternate across the city's diverse art pool on odd fact numbers
    spec = cityPool[numIdx % cityPool.length];
  } else {
    spec = MOTIF_ART_MAP[motif];
  }

  const fallbackSrc = (cityId && CITY_IMAGES[cityId]) || historicLandmarksImg;
  const src = spec?.src ?? fallbackSrc;
  const focalClass = spec?.focalClass ?? 'object-center';
  const tintOverlay = spec?.tintOverlay ?? 'from-slate-900/10 via-transparent to-amber-400/10';

  return (
    <div
      className={`relative overflow-hidden bg-[#F4FAFF] ${
        className ?? 'w-full aspect-[16/10] rounded-2xl border border-[#E5DCCB]'
      }`}
    >
      <img
        src={src}
        alt={title ? `${title} 3D storybook illustration` : `${motif} storybook scene`}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-transform duration-700 ${focalClass}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${tintOverlay}`}
      />
    </div>
  );
};
