import React, { useState } from 'react';
import heroAirportImg from '../assets/images/hero_christmas_airport_1796490388500.jpg';
import londonImg from '../assets/images/city_london_christmas_1796490388635.jpg';
import parisImg from '../assets/images/city_paris_christmas_1796490388774.jpg';
import viennaImg from '../assets/images/city_vienna_christmas_1796490916583.jpg';
import laplandImg from '../assets/images/city_lapland_christmas_1796490388848.jpg';
import tokyoImg from '../assets/images/city_tokyo_christmas_1796490389857.jpg';
import sydneyImg from '../assets/images/city_sydney_christmas_1796490915945.jpg';
import rioImg from '../assets/images/city_rio_christmas_1796490916372.jpg';
import newYorkImg from '../assets/images/city_new_york_christmas_1796490390212.jpg';
import speakingStageImg from '../assets/images/story_speaking_stage_1796491066308.jpg';
import winterLightsImg from '../assets/images/story_winter_lights_1796491065254.jpg';
import christmasMarketImg from '../assets/images/story_christmas_market_1796491064720.jpg';
import festiveTreatsImg from '../assets/images/story_festive_treats_1796491065140.jpg';
import mysteryVaultImg from '../assets/images/story_mystery_vault_1796491065896.jpg';
import parisLouvreImg from '../assets/images/scene_paris_louvre_1796491424584.jpg';
import viennaPalaceImg from '../assets/images/scene_vienna_palace_1796491424531.jpg';
import laplandAuroraImg from '../assets/images/scene_lapland_aurora_1796491425241.jpg';
import tokyoShibuyaImg from '../assets/images/scene_tokyo_shibuya_1796491425641.jpg';
import sydneyBondiImg from '../assets/images/scene_sydney_bondi_1796491426680.jpg';
import rioCopacabanaImg from '../assets/images/scene_rio_copacabana_1796491426702.jpg';

export const HERO_AIRPORT_IMAGE = heroAirportImg;
export const SPEAKING_STAGE_IMAGE = speakingStageImg;

export const CITY_IMAGE_MAP: Record<string, string | undefined> = {
  london: londonImg,
  paris: parisImg,
  vienna: viennaImg,
  lapland: laplandImg,
  tokyo: tokyoImg,
  sydney: sydneyImg,
  rio: rioImg,
  'new-york': newYorkImg,
};

const MISSION_IMAGE_MAP: Record<string, string> = {
  'lon-1': heroAirportImg,
  'lon-2': winterLightsImg,
  'lon-3': londonImg,

  'par-1': festiveTreatsImg,
  'par-2': parisLouvreImg,
  'par-3': parisImg,

  'vie-1': viennaPalaceImg,
  'vie-2': viennaImg,
  'vie-3': christmasMarketImg,

  'lap-1': laplandAuroraImg,
  'lap-2': laplandImg,
  'lap-3': mysteryVaultImg,

  'tok-1': tokyoImg,
  'tok-2': tokyoShibuyaImg,
  'tok-3': winterLightsImg,

  'syd-1': sydneyBondiImg,
  'syd-2': sydneyImg,
  'syd-3': speakingStageImg,

  'rio-1': rioCopacabanaImg,
  'rio-2': rioImg,
  'rio-3': festiveTreatsImg,

  'nyc-1': newYorkImg,
  'nyc-2': winterLightsImg,
  'nyc-3': heroAirportImg,
};

const SECRETS_BANNER_MAP: Record<string, string> = {
  paris: parisLouvreImg,
  vienna: viennaPalaceImg,
  lapland: laplandAuroraImg,
  tokyo: tokyoShibuyaImg,
  sydney: sydneyBondiImg,
  rio: rioCopacabanaImg,
  'new-york': newYorkImg,
};

export function getMissionArtwork(missionId: string, cityId: string): string {
  return MISSION_IMAGE_MAP[missionId] ?? CITY_IMAGE_MAP[cityId] ?? speakingStageImg;
}

export function getCitySecretsBanner(cityId: string): string {
  return SECRETS_BANNER_MAP[cityId] ?? mysteryVaultImg;
}

interface CityHeroImageProps {
  cityId: string;
  cityName: string;
  className?: string;
  aspectClass?: string;
  children?: React.ReactNode;
}

/**
 * Renders high-resolution 3D storybook artwork for cities with generated assets,
 * seamlessly falling back to rich multi-layered architectural SVG panoramas
 * for Vienna, Sydney, Rio de Janeiro (or if an image fails to load).
 */
export const CityVisualScene: React.FC<CityHeroImageProps> = ({
  cityId,
  cityName,
  className = '',
  aspectClass = 'aspect-video',
  children,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const src = CITY_IMAGE_MAP[cityId];

  return (
    <div className={`relative overflow-hidden bg-[#F4FAFF] ${aspectClass} ${className}`}>
      {src && !imgFailed ? (
        <img
          src={src}
          alt={`${cityName} festive winter panorama`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700"
        />
      ) : (
        <ScenicArchitecturalSvg cityId={cityId} title={cityName} />
      )}
      {children}
    </div>
  );
};

interface HeroAirportVisualProps {
  className?: string;
  children?: React.ReactNode;
}

export const HeroAirportVisual: React.FC<HeroAirportVisualProps> = ({
  className = '',
  children,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden aspect-video bg-[#EAF5FF] ${className}`}>
      {!imgFailed ? (
        <img
          src={HERO_AIRPORT_IMAGE}
          alt="Christmas Airlines winter airport with golden passenger jet ready for departure"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <ScenicArchitecturalSvg cityId="airport" title="Christmas Airlines Winter Airport" />
      )}
      {children}
    </div>
  );
};

/**
 * Rich, multi-layered 16:9 architectural storybook vector scenes for Vienna, Sydney, Rio,
 * and resilient fallback artwork for all other scenes.
 */
export const ScenicArchitecturalSvg: React.FC<{ cityId: string; title: string }> = ({
  cityId,
  title,
}) => {
  if (cityId === 'vienna') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-label={title}>
        <defs>
          <linearGradient id="viennaSky" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#E6F2FF" />
            <stop offset="48%" stopColor="#F5EEFF" />
            <stop offset="100%" stopColor="#FFF1E0" />
          </linearGradient>
          <linearGradient id="viennaPlaza" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5EBE0" />
            <stop offset="100%" stopColor="#EADBC8" />
          </linearGradient>
          <radialGradient id="viennaGlow" cx="50%" cy="55%" r="48%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="450" fill="url(#viennaSky)" />
        {/* Soft dusk clouds */}
        <ellipse cx="160" cy="95" rx="130" ry="32" fill="#FFFFFF" opacity="0.6" />
        <ellipse cx="640" cy="110" rx="150" ry="36" fill="#FFFFFF" opacity="0.55" />
        <circle cx="400" cy="240" r="220" fill="url(#viennaGlow)" />

        {/* Historic Vienna Rathaus & St. Stephen's Gothic Spire */}
        <g fill="#D6C7D8" opacity="0.72">
          <rect x="65" y="195" width="120" height="145" rx="3" />
          <polygon points="85,195 100,150 115,195" />
          <rect x="615" y="185" width="130" height="155" rx="3" />
          <polygon points="650,185 680,120 710,185" />
        </g>

        {/* St. Stephen's Gothic Spire & Rathaus facade */}
        <g>
          <rect x="250" y="175" width="300" height="165" fill="#EDE4F0" stroke="#C4B5C9" strokeWidth="2" />
          <polygon points="375,175 400,48 425,175" fill="#8B7AA8" />
          <polygon points="392,85 400,32 408,85" fill="#B79CED" />
          <circle cx="400" cy="28" r="5" fill="#F59E0B" />
          {/* Patterned St. Stephen's tiled roof */}
          <polygon points="250,175 375,130 375,175" fill="#0F766E" opacity="0.82" />
          <polygon points="425,175 425,130 550,175" fill="#D97706" opacity="0.72" />
          {/* Warm lit Gothic arched windows */}
          {[275, 315, 350, 445, 480, 515].map((x) => (
            <path key={x} d={`M${x},255 L${x},210 Q${x + 12},192 ${x + 24},210 L${x + 24},255 Z`} fill="#FDE68A" opacity="0.88" />
          ))}
        </g>

        {/* Snowy Cobblestone Christkindlmarkt Plaza */}
        <rect x="0" y="335" width="800" height="115" fill="url(#viennaPlaza)" />
        <ellipse cx="400" cy="360" rx="340" ry="26" fill="#FFFFFF" opacity="0.55" />

        {/* Grand Rathaus Christmas Tree */}
        <g>
          <polygon points="400,150 355,235 445,235" fill="#059669" />
          <polygon points="400,190 335,285 465,285" fill="#047857" />
          <polygon points="400,235 315,340 485,340" fill="#065F46" />
          <circle cx="400" cy="144" r="9" fill="#FBBF24" />
          {[
            [384, 210], [416, 215], [368, 255], [402, 260], [434, 262],
            [348, 308], [390, 314], [428, 305], [456, 322],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill={idx % 2 === 0 ? '#FDE047' : '#FB7185'} />
          ))}
        </g>

        {/* Wooden Christkindlmarkt Stalls left & right */}
        {[85, 570].map((sx, i) => (
          <g key={sx}>
            <rect x={sx} y="290" width="145" height="72" rx="6" fill="#92400E" />
            <rect x={sx + 10} y="302" width="125" height="32" rx="4" fill="#FEF3C7" />
            <polygon points={`${sx - 12},292 ${sx + 72},252 ${sx + 157},292`} fill={i === 0 ? '#BE123C' : '#0F766E'} />
            <polygon points={`${sx - 12},292 ${sx + 72},252 ${sx + 157},292`} fill="#FFFFFF" opacity="0.18" />
            <circle cx={sx + 38} cy="318" r="7" fill="#F59E0B" opacity="0.85" />
            <circle cx={sx + 74} cy="318" r="7" fill="#FB7185" opacity="0.85" />
            <circle cx={sx + 108} cy="318" r="7" fill="#38BDF8" opacity="0.85" />
          </g>
        ))}

        {/* Golden fairy-light festoons & snowflakes */}
        <path d="M90,265 Q240,295 395,255 Q560,295 710,265" fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="3 7" />
        {[120, 210, 290, 510, 620, 720, 175, 460].map((x, idx) => (
          <circle key={x} cx={x} cy={65 + (idx % 4) * 38} r="2.8" fill="#FFFFFF" opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (cityId === 'sydney') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-label={title}>
        <defs>
          <linearGradient id="sydSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F7FA" />
            <stop offset="55%" stopColor="#FFF9E6" />
            <stop offset="100%" stopColor="#FFE8EF" />
          </linearGradient>
          <linearGradient id="sydSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#sydSky)" />
        {/* Golden summer sun & soft clouds */}
        <circle cx="675" cy="95" r="46" fill="#FDE047" opacity="0.9" />
        <circle cx="675" cy="95" r="72" fill="#FEF08A" opacity="0.35" />
        <ellipse cx="210" cy="85" rx="125" ry="26" fill="#FFFFFF" opacity="0.72" />
        <ellipse cx="470" cy="68" rx="95" ry="22" fill="#FFFFFF" opacity="0.62" />

        {/* Sydney Harbour Bridge ("The Coathanger") */}
        <g stroke="#64748B" fill="none">
          <path d="M55,285 Q245,98 435,285" strokeWidth="10" />
          <path d="M75,285 Q245,126 415,285" strokeWidth="5" />
          <line x1="40" y1="242" x2="460" y2="242" stroke="#475569" strokeWidth="8" />
          {[120, 160, 200, 245, 290, 330, 370].map((vx) => (
            <line key={vx} x1={vx} y1="168" x2={vx} y2="242" stroke="#94A3B8" strokeWidth="2.5" />
          ))}
          <rect x="42" y="195" width="34" height="92" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <rect x="415" y="195" width="34" height="92" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
        </g>

        {/* Sparkling Sydney Harbour */}
        <rect x="0" y="280" width="800" height="170" fill="url(#sydSea)" />
        {[90, 230, 420, 560, 690].map((sx, i) => (
          <ellipse key={sx} cx={sx} cy={325 + (i % 3) * 26} rx="52" ry="3.5" fill="#E0F2FE" opacity="0.55" />
        ))}

        {/* Sydney Opera House Sails on Bennelong Point */}
        <g>
          <rect x="295" y="274" width="365" height="24" rx="4" fill="#E2E8F0" />
          <path d="M325,274 Q352,145 432,274 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M368,274 Q405,120 485,274 Z" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M440,274 Q485,152 552,274 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M518,274 Q562,175 628,274 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          {/* Warm interior glass arcs */}
          <path d="M378,274 Q405,212 436,274 Z" fill="#FDE68A" opacity="0.65" />
          <path d="M454,274 Q486,216 518,274 Z" fill="#FDE68A" opacity="0.65" />
        </g>

        {/* Golden Bondi beach arc foreground + festive beach parasol & surfboard */}
        <path d="M0,382 Q380,340 800,398 L800,450 L0,450 Z" fill="#FDE68A" />
        <path d="M0,382 Q380,340 800,398" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity="0.85" />
        {/* Festive Christmas tree on sunny waterfront */}
        <g transform="translate(115, 295)">
          <polygon points="30,0 8,36 52,36" fill="#10B981" />
          <polygon points="30,22 2,62 58,62" fill="#059669" />
          <circle cx="30" cy="-4" r="5" fill="#FBBF24" />
          <circle cx="22" cy="30" r="3" fill="#FB7185" />
          <circle cx="38" cy="46" r="3" fill="#FDE047" />
        </g>
        {/* Sailboat on harbour */}
        <polygon points="695,332 715,282 742,332" fill="#FFFFFF" />
        <path d="M686,335 L752,335 L742,346 L696,346 Z" fill="#E11D48" />
      </svg>
    );
  }

  if (cityId === 'rio') {
    return (
      <svg viewBox="0 0 800 450" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-label={title}>
        <defs>
          <linearGradient id="rioSky" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="55%" stopColor="#FFEBF0" />
            <stop offset="100%" stopColor="#FFF7DB" />
          </linearGradient>
          <linearGradient id="rioLagoon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#rioSky)" />
        <circle cx="145" cy="96" r="42" fill="#FDE047" opacity="0.88" />
        <ellipse cx="520" cy="82" rx="135" ry="26" fill="#FFFFFF" opacity="0.65" />

        {/* Sugarloaf Mountain & Bondinho cable car */}
        <path d="M510,300 Q605,112 695,300 Z" fill="#34D399" opacity="0.85" />
        <path d="M405,300 Q468,186 540,300 Z" fill="#10B981" opacity="0.75" />
        <line x1="470" y1="196" x2="606" y2="146" stroke="#475569" strokeWidth="2.2" />
        <rect x="526" y="164" width="28" height="18" rx="4" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Mount Corcovado & Christ the Redeemer */}
        <path d="M60,305 Q210,126 375,305 Z" fill="#059669" opacity="0.88" />
        <g transform="translate(212, 72)">
          <rect x="-8" y="48" width="16" height="16" fill="#E2E8F0" rx="2" />
          <line x1="0" y1="12" x2="0" y2="48" stroke="#FFFDF7" strokeWidth="8" strokeLinecap="round" />
          <line x1="-26" y1="22" x2="26" y2="22" stroke="#FFFDF7" strokeWidth="6" strokeLinecap="round" />
          <circle cx="0" cy="7" r="5.5" fill="#FFFDF7" />
        </g>

        {/* Guanabara Bay & Lagoa Lagoon */}
        <rect x="0" y="295" width="800" height="155" fill="url(#rioLagoon)" />
        {/* Lagoa Floating Christmas Tree */}
        <g transform="translate(410, 206)">
          <rect x="-42" y="128" width="84" height="9" rx="4" fill="#FFFFFF" opacity="0.9" />
          <polygon points="0,8 -28,68 28,68" fill="#16A34A" />
          <polygon points="0,38 -38,100 38,100" fill="#15803D" />
          <polygon points="0,68 -46,128 46,128" fill="#166534" />
          <circle cx="0" cy="4" r="7" fill="#FBBF24" />
          {[
            [-10, 48], [12, 54], [-18, 86], [8, 82], [24, 92], [-24, 114], [0, 112], [26, 118],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill={i % 2 === 0 ? '#FDE047' : '#FB7185'} />
          ))}
        </g>

        {/* Copacabana Black-and-white wave promenade foreground */}
        <path d="M0,388 Q220,362 460,388 T800,382 L800,450 L0,450 Z" fill="#FFFDF7" />
        <path d="M0,418 Q80,398 160,418 T320,418 T480,418 T640,418 T800,418" fill="none" stroke="#334155" strokeWidth="8" opacity="0.7" />
        {/* Illuminated tropical palms */}
        {[92, 718].map((px) => (
          <g key={px} transform={`translate(${px}, 288)`}>
            <path d="M0,108 Q8,56 0,10" fill="none" stroke="#92400E" strokeWidth="7" strokeLinecap="round" />
            <path d="M0,12 Q-34,-2 -44,22 M0,12 Q-12,-18 20,-14 M0,12 Q34,2 44,26" fill="none" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-16" cy="14" r="3.5" fill="#FDE047" />
            <circle cx="18" cy="12" r="3.5" fill="#FB7185" />
          </g>
        ))}
      </svg>
    );
  }

  // Fallback / Airport festive illustration
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-label={title}>
      <defs>
        <linearGradient id="airSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EBF6FF" />
          <stop offset="60%" stopColor="#F5EEFF" />
          <stop offset="100%" stopColor="#FFF5E6" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#airSky)" />
      <ellipse cx="200" cy="95" rx="140" ry="30" fill="#FFFFFF" opacity="0.75" />
      <ellipse cx="620" cy="120" rx="160" ry="32" fill="#FFFFFF" opacity="0.7" />
      <rect x="0" y="325" width="800" height="125" fill="#E2E8F0" />
      <path d="M220,245 L510,205 L560,222 L240,275 Z" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="2" />
      <polygon points="480,210 535,155 552,208" fill="#E11D48" />
    </svg>
  );
};
