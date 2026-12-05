import React, { useEffect, useState } from 'react';
import { AvatarAppearance } from '../types/adventure';
import pixarTraveler from '../assets/images/hero_pixar_traveler_1796491586663.jpg';
import pixarGuide from '../assets/images/hero_pixar_guide_1796491587501.jpg';
import pixarChef from '../assets/images/hero_pixar_chef_1796491588202.jpg';
import pixarArtist from '../assets/images/hero_pixar_artist_1796491588755.jpg';
import pixarArctic from '../assets/images/hero_pixar_arctic_1796491588531.jpg';
import pixarSummer from '../assets/images/hero_pixar_summer_1796491625738.jpg';
import pixarTech from '../assets/images/hero_pixar_tech_1796491627163.jpg';
import pixarSanta from '../assets/images/hero_pixar_santa_helper_1796491627980.jpg';
import pixarScholar from '../assets/images/hero_pixar_scholar_1796491628035.jpg';

interface CharacterAvatarProps {
  appearance: AvatarAppearance;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const CHARACTER_PORTRAIT_MAP: Record<string, string> = {
  // London
  'Oliver Finch': pixarTraveler,
  'Clara Bennett': pixarGuide,
  'Maya Patel': pixarArtist,
  'Arthur Higgins': pixarScholar,
  'Liam Gallagher-Shaw': pixarChef,
  'Sophie Sterling': pixarGuide,

  // Paris
  'Camille Laurent': pixarArtist,
  'Henri Moreau': pixarChef,
  'Lucas Moreau': pixarScholar,
  'Élodie Vance': pixarArtist,
  'Theo Bennett': pixarTraveler,
  'Margaux Delacroix': pixarArtist,

  // Vienna
  'Jonas Gruber': pixarTraveler,
  'Lukas Wagner': pixarChef,
  'Elena Novak': pixarGuide,
  'Klara Hofstätter': pixarArtist,
  'Hanna Weber': pixarArtist,
  'Moritz Lindner': pixarScholar,

  // Lapland
  'Pippin Frost': pixarSanta,
  'Elara Pine': pixarGuide,
  'Nils Korhonen': pixarArctic,
  'Astrid Lindqvist': pixarArtist,
  'Mikko Lehto': pixarArctic,
  'Freja Holm': pixarGuide,

  // Tokyo
  'Kenji Sato': pixarTech,
  'Yuki Tanaka': pixarArtist,
  'Hana Kobayashi': pixarArtist,
  'Daichi Fujimoto': pixarChef,
  'Riku Takahashi': pixarScholar,
  'Dr. Mei Fujisawa': pixarGuide,

  // Sydney
  'Emma Carter': pixarSummer,
  'Jack Cooper': pixarTech,
  'Maya Chen': pixarSummer,
  'Liam Gallagher': pixarScholar,
  'Chloe Bennett': pixarSummer,
  'Sam Rivera': pixarTraveler,

  // Rio de Janeiro
  'Mateus Silva': pixarTech,
  'Beatriz Costa': pixarSummer,
  'Lucas Rocha': pixarTraveler,
  'Camila Mendes': pixarGuide,
  'Rafael Tavares': pixarTraveler,
  'Helena Souza': pixarArtist,

  // New York
  'Dylan Brooks': pixarArctic,
  'Rachel Kim': pixarGuide,
  'Maya Brooks': pixarArtist,
  'Jonathan Vance': pixarScholar,
  'Leo Hartman': pixarTraveler,
  'Sophie Mercer': pixarSanta,
};

type AccessoryKey = AvatarAppearance['accessory'];

const ACCESSORY_PORTRAIT_MAP: Record<AccessoryKey, string> = {
  scarf: pixarTraveler,
  glasses: pixarGuide,
  apron: pixarChef,
  beret: pixarArtist,
  beanie: pixarArctic,
  sunhat: pixarSummer,
  headphones: pixarTech,
  'santa-hat': pixarSanta,
};

function resolvePixarPortrait(name: string, accessory: AccessoryKey): string {
  return CHARACTER_PORTRAIT_MAP[name] ?? ACCESSORY_PORTRAIT_MAP[accessory] ?? pixarTraveler;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  appearance,
  name,
  size = 'md',
}) => {
  const { skinTone, hairColor, outfitColor, accentColor, accessory } = appearance;
  const portraitSrc = resolvePixarPortrait(name, accessory);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [portraitSrc, name]);

  const sizeClass =
    size === 'sm'
      ? 'w-12 h-12 rounded-2xl'
      : size === 'lg'
        ? 'w-24 h-24 sm:w-28 sm:h-28 rounded-[22px]'
        : 'w-20 h-20 rounded-2xl';

  return (
    <div
      className={`${sizeClass} shrink-0 p-[3px] shadow-md transition-transform duration-200 hover:scale-[1.03]`}
      style={{
        background: `linear-gradient(135deg, ${outfitColor}, ${accentColor})`,
      }}
      title={name}
    >
      <div className="w-full h-full rounded-[inherit] overflow-hidden bg-[#FFFDF7] ring-1 ring-white/85 flex items-center justify-center relative">
        {!hasError ? (
          <>
            <img
              src={portraitSrc}
              alt={`${name} — 3D animated character portrait`}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top select-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_-8px_14px_rgba(15,23,42,0.14),inset_0_1px_1px_rgba(255,255,255,0.45)]"
            />
          </>
        ) : (
          <svg viewBox="0 0 80 80" className="w-full h-full" aria-label={name}>
            <rect x="0" y="0" width="80" height="80" fill="#EDF5FC" />
            <path d="M14,80 C14,61 25,53 40,53 C55,53 66,61 66,80 Z" fill={outfitColor} />
            <circle cx="40" cy="30" r="17" fill={hairColor} />
            <ellipse cx="40" cy="34" rx="14" ry="15" fill={skinTone} />
          </svg>
        )}
      </div>
    </div>
  );
};
