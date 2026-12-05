import { CityData } from '../types/adventure';

export type CityBaseInfo = Omit<CityData, 'missions'>;

export const CITIES_BASE: CityBaseInfo[] = [
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    emoji: '🇬🇧',
    themeBadge: 'Royal Lights & West End',
    theme: {
      bannerBg: 'from-[#EBF6FF] via-[#FFF4F6] to-[#FFF8DB]',
      cardBorder: 'border-sky-200',
      accentText: 'text-sky-800',
      accentBg: 'bg-sky-50',
      badgeBg: 'bg-sky-100 text-sky-900',
    },
    stampTitle: 'Royal Christmas Stamp',
    stampMotto: 'Mind the Holiday Magic!',
    magicRelic: null,
    festiveTradition:
      'Oxford Street and Regent Street sparkle with angel and star illuminations, Covent Garden hosts giant holiday trees and carolers, and Christmas crackers pop at festive dinners.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-sky-100 via-indigo-50 to-rose-100 border border-white">
        <rect x="0" y="92" width="240" height="28" fill="#e2e8f0" />
        <rect x="34" y="34" width="24" height="58" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="32,34 46,14 60,34" fill="#e11d48"/>
        <circle cx="46" cy="48" r="7" fill="#fef08a" stroke="#d97706" stroke-width="1.5"/>
        <polygon points="120,24 102,54 138,54" fill="#10b981"/>
        <polygon points="120,42 96,74 144,74" fill="#059669"/>
        <polygon points="120,60 90,92 150,92" fill="#047857"/>
        <circle cx="120" cy="21" r="5" fill="#fbbf24"/>
        <circle cx="111" cy="50" r="3" fill="#f43f5e"/>
        <circle cx="129" cy="68" r="3.5" fill="#38bdf8"/>
        <rect x="164" y="62" width="46" height="30" rx="5" fill="#ef4444"/>
        <rect x="170" y="67" width="12" height="9" rx="1.5" fill="#e0f2fe"/>
        <rect x="186" y="67" width="18" height="9" rx="1.5" fill="#e0f2fe"/>
        <circle cx="174" cy="93" r="5" fill="#334155"/>
        <circle cx="200" cy="93" r="5" fill="#334155"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'lon-item-1', name: 'Royal Christmas Cracker', emoji: '🧨', spot: 'Tucked beside Big Ben’s golden clock face' },
      { id: 'lon-item-2', name: 'Covent Garden Carol Bell', emoji: '🔔', spot: 'Hanging on the tallest pine branch in the square' },
      { id: 'lon-item-3', name: 'Santa’s Double-Decker Parcel', emoji: '🎁', spot: 'Resting on the top deck of the red bus' },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    emoji: '🇫🇷',
    themeBadge: 'Champs-Élysées Lights & Patisseries',
    theme: {
      bannerBg: 'from-[#FFF0F5] via-[#FFF6EC] to-[#FFF8DB]',
      cardBorder: 'border-rose-200',
      accentText: 'text-rose-800',
      accentBg: 'bg-rose-50',
      badgeBg: 'bg-rose-100 text-rose-900',
    },
    stampTitle: 'Lumière de Noël Stamp',
    stampMotto: 'Joyeux Noël from Paris!',
    magicRelic: {
      id: 'relic-paris',
      name: 'Golden Bûche Star',
      emoji: '🎂',
      power: 'Fills every holiday table with sweet Parisian warmth.',
    },
    festiveTradition:
      'Paris glows with golden Champs-Élysées tree lights, window displays at grand department stores, Christmas markets along the Seine, and famous Bûche de Noël cakes in patisseries.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-rose-100 via-pink-50 to-amber-100 border border-white">
        <rect x="0" y="95" width="240" height="25" fill="#fce7f3" />
        <path d="M114,20 L126,20 L132,58 L148,95 L133,95 L120,70 L107,95 L92,95 L108,58 Z" fill="#f43f5e" opacity="0.85"/>
        <circle cx="120" cy="15" r="4.5" fill="#fbbf24"/>
        <circle cx="111" cy="56" r="2.8" fill="#fef08a"/>
        <circle cx="129" cy="56" r="2.8" fill="#fef08a"/>
        <rect x="30" y="64" width="48" height="31" rx="4" fill="#fff1f2" stroke="#fb7185" stroke-width="2"/>
        <path d="M28,64 L36,54 L44,64 L52,54 L60,64 L68,54 L76,64 L80,64 L80,70 L28,70 Z" fill="#fb7185"/>
        <rect x="172" y="72" width="26" height="23" rx="3" fill="#fbbf24"/>
        <line x1="185" y1="72" x2="185" y2="95" stroke="#e11d48" stroke-width="2.5"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'par-item-1', name: 'Eiffel Fairy Lantern', emoji: '🏮', spot: 'Glowing near the upper lattice of the Paris tower' },
      { id: 'par-item-2', name: 'Pistachio Noël Macaron', emoji: '🧁', spot: 'Hidden under the striped patisserie awning' },
      { id: 'par-item-3', name: 'Velvet Ribboned Gift', emoji: '🎀', spot: 'Tucked right beside the golden holiday box' },
    ],
  },
  {
    id: 'vienna',
    name: 'Vienna',
    country: 'Austria',
    emoji: '🇦🇹',
    themeBadge: 'Christkindlmarkt & Holiday Music',
    theme: {
      bannerBg: 'from-[#FFF8DB] via-[#FFFDF2] to-[#FFF0F5]',
      cardBorder: 'border-amber-200',
      accentText: 'text-amber-800',
      accentBg: 'bg-amber-50',
      badgeBg: 'bg-amber-100 text-amber-900',
    },
    stampTitle: 'Christkindlmarkt Stamp',
    stampMotto: 'Frohe Weihnachten in Wien!',
    magicRelic: {
      id: 'relic-vienna',
      name: 'Symphony Glass Bell',
      emoji: '🎶',
      power: 'Rings with gentle holiday harmony across snowy squares.',
    },
    festiveTradition:
      'Vienna is famous for historic Christkindlmarkt squares, wooden stalls with hand-carved ornaments, warm spiced punch, and classical Christmas concerts.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-amber-100 via-yellow-50 to-rose-100 border border-white">
        <rect x="0" y="94" width="240" height="26" fill="#fef3c7" />
        <rect x="34" y="56" width="64" height="38" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <polygon points="28,56 66,34 104,56" fill="#dc2626"/>
        <line x1="34" y1="74" x2="98" y2="74" stroke="#b45309" stroke-width="2"/>
        <circle cx="144" cy="72" r="9" fill="#f59e0b"/>
        <rect x="150" y="34" width="5" height="38" rx="2" fill="#d97706"/>
        <path d="M155,34 Q176,38 172,54 Q162,48 155,50 Z" fill="#f59e0b"/>
        <circle cx="200" cy="48" r="10" fill="#fb7185"/>
        <line x1="200" y1="24" x2="200" y2="38" stroke="#92400e" stroke-width="2"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'vie-item-1', name: 'Hand-Carved Wooden Angel', emoji: '👼', spot: 'Perched on the roof peak of the market stall' },
      { id: 'vie-item-2', name: 'Vienna Waltz Sheet Star', emoji: '🎼', spot: 'Resting beside the golden music note' },
      { id: 'vie-item-3', name: 'Cinnamon Punch Mug', emoji: '☕', spot: 'Warming near the festive red ornament' },
    ],
  },
  {
    id: 'lapland',
    name: 'Lapland',
    country: 'Finland',
    emoji: '🇫🇮',
    themeBadge: 'Santa’s Village & Arctic Snow',
    theme: {
      bannerBg: 'from-[#EBF6FF] via-[#ECFEFF] to-[#E8FBF3]',
      cardBorder: 'border-cyan-200',
      accentText: 'text-cyan-800',
      accentBg: 'bg-cyan-50',
      badgeBg: 'bg-cyan-100 text-cyan-900',
    },
    stampTitle: 'Arctic Circle Santa Stamp',
    stampMotto: 'Hyvää Joulua from Lapland!',
    magicRelic: {
      id: 'relic-lapland',
      name: 'North Star Sleigh Bell',
      emoji: '🛷',
      power: 'Guides Santa’s sleigh safely through the deepest snow.',
    },
    festiveTradition:
      'Lapland is home to Santa Claus Village on the Arctic Circle, friendly workshop elves, caring reindeer keepers, snowy pine forests, and dancing Northern Lights.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-sky-100 via-cyan-50 to-emerald-100 border border-white">
        <rect x="0" y="92" width="240" height="28" fill="#f0f9ff" />
        <path d="M20,26 Q75,10 125,28 T220,22" fill="none" stroke="#34d399" stroke-width="6" stroke-linecap="round" opacity="0.65"/>
        <path d="M30,36 Q85,22 135,38 T215,32" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>
        <rect x="36" y="56" width="58" height="36" rx="4" fill="#fee2e2" stroke="#e11d48" stroke-width="2"/>
        <polygon points="30,56 65,32 100,56" fill="#e11d48"/>
        <rect x="59" y="70" width="12" height="22" rx="2" fill="#b45309"/>
        <rect x="132" y="72" width="38" height="14" rx="4" fill="#f43f5e"/>
        <circle cx="192" cy="74" r="7" fill="#b45309"/>
        <path d="M190,67 L186,58 M194,67 L199,58" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'lap-item-1', name: 'Elf’s Golden Key', emoji: '🗝️', spot: 'Glinting right beside the red workshop door' },
      { id: 'lap-item-2', name: 'Rudolph’s Red Nose Gem', emoji: '🔴', spot: 'Shining near the reindeer’s antlers in the snow' },
      { id: 'lap-item-3', name: 'Aurora Crystal Snowflake', emoji: '❄️', spot: 'Floating inside the green Northern Lights wave' },
    ],
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    emoji: '🇯🇵',
    themeBadge: 'Winter Illuminations & Festive Treats',
    theme: {
      bannerBg: 'from-[#F3EEFF] via-[#EBF6FF] to-[#FFF0F5]',
      cardBorder: 'border-violet-200',
      accentText: 'text-violet-800',
      accentBg: 'bg-violet-50',
      badgeBg: 'bg-violet-100 text-violet-900',
    },
    stampTitle: 'Tokyo Winter Illumination Stamp',
    stampMotto: 'Merī Kurisumasu in Tokyo!',
    magicRelic: {
      id: 'relic-tokyo',
      name: 'Crystal Strawberry Cake Charm',
      emoji: '🍓',
      power: 'Brings joyful surprise and sparkling light to any celebration.',
    },
    festiveTradition:
      'Tokyo dazzles with high-tech winter illuminations, gift exchanges with friends, festive Christmas cakes (like classic strawberry cream cake), and lively holiday street scenes.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-violet-100 via-sky-50 to-rose-100 border border-white">
        <rect x="0" y="94" width="240" height="26" fill="#ede9fe" />
        <path d="M54,18 L62,18 L74,94 L42,94 Z" fill="#fb7185"/>
        <line x1="48" y1="48" x2="68" y2="48" stroke="#fef08a" stroke-width="3"/>
        <line x1="45" y1="72" x2="71" y2="72" stroke="#38bdf8" stroke-width="3"/>
        <path d="M100,94 Q142,32 184,94" fill="none" stroke="#8b5cf6" stroke-width="4" stroke-dasharray="6 4"/>
        <circle cx="142" cy="52" r="6" fill="#fbbf24"/>
        <rect x="194" y="70" width="26" height="24" rx="4" fill="#38bdf8"/>
        <circle cx="207" cy="68" r="5" fill="#f43f5e"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'tok-item-1', name: 'Neon Star Beacon', emoji: '🗼', spot: 'Shining near the top of Tokyo’s glowing tower' },
      { id: 'tok-item-2', name: 'Violet Light Arch Gem', emoji: '💜', spot: 'Sparkling along the curved illumination arch' },
      { id: 'tok-item-3', name: 'Wrapped Holiday Surprise', emoji: '🎁', spot: 'Waiting beside the blue gift box' },
    ],
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    emoji: '🇦🇺',
    themeBadge: 'Sunny Summer Christmas & Harbour',
    theme: {
      bannerBg: 'from-[#FFF8DB] via-[#EBF6FF] to-[#E8FBF3]',
      cardBorder: 'border-teal-200',
      accentText: 'text-teal-800',
      accentBg: 'bg-teal-50',
      badgeBg: 'bg-teal-100 text-teal-900',
    },
    stampTitle: 'Summer Solstice Santa Stamp',
    stampMotto: 'Merry Christmas from Sunny Sydney!',
    magicRelic: {
      id: 'relic-sydney',
      name: 'Sunbeam Surfboard Star',
      emoji: '☀️',
      power: 'Spreads bright summer holiday cheer even on the warmest days.',
    },
    festiveTradition:
      'In Sydney, Christmas comes in warm summer sunshine! Locals and visitors celebrate near the harbour and beaches, wear Santa hats with summer outfits, enjoy fresh seafood and fruit feasts, and watch coastal carols.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-amber-100 via-sky-50 to-teal-100 border border-white">
        <circle cx="202" cy="28" r="15" fill="#fbbf24"/>
        <path d="M0,84 Q40,74 80,84 T160,84 T240,84 L240,120 L0,120 Z" fill="#38bdf8" opacity="0.45"/>
        <rect x="0" y="96" width="240" height="24" fill="#fde68a"/>
        <path d="M44,86 Q56,42 88,86 Z" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
        <path d="M92,86 Q106,52 132,86 Z" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
        <polygon points="164,84 178,52 194,84" fill="#ef4444"/>
        <rect x="160" y="82" width="38" height="8" rx="4" fill="#ffffff"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'syd-item-1', name: 'Harbour Sail Star', emoji: '⛵', spot: 'Glinting right above the curved white sail' },
      { id: 'syd-item-2', name: 'Summer Santa Hat', emoji: '👒', spot: 'Resting beside the bright beach hat' },
      { id: 'syd-item-3', name: 'Golden Sunshine Pearl', emoji: '🌞', spot: 'Shining near the warm summer sun' },
    ],
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    country: 'Brazil',
    emoji: '🇧🇷',
    themeBadge: 'Tropical Christmas, Samba & Colour',
    theme: {
      bannerBg: 'from-[#E8FBF3] via-[#FFF8DB] to-[#FFF0F5]',
      cardBorder: 'border-emerald-200',
      accentText: 'text-emerald-800',
      accentBg: 'bg-emerald-50',
      badgeBg: 'bg-emerald-100 text-emerald-900',
    },
    stampTitle: 'Tropical Noël & Samba Stamp',
    stampMotto: 'Feliz Natal from Rio de Janeiro!',
    magicRelic: {
      id: 'relic-rio',
      name: 'Samba Rhythm Maraca',
      emoji: '🥁',
      power: 'Fills every holiday gathering with joyful rhythm and bright colour.',
    },
    festiveTradition:
      'Rio de Janeiro celebrates a warm, vibrant tropical Christmas with palm trees wrapped in lights, colourful ornaments, lively percussion and samba rhythms, beachside cheer, and family feasts.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-emerald-100 via-amber-50 to-rose-100 border border-white">
        <path d="M0,96 Q58,42 116,96 Z" fill="#34d399" opacity="0.5"/>
        <rect x="0" y="94" width="240" height="26" fill="#fef3c7"/>
        <path d="M52,94 Q56,64 48,40" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <path d="M48,40 Q28,32 20,46 M48,40 Q46,22 62,24 M48,40 Q70,30 76,46" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
        <circle cx="36" cy="48" r="3" fill="#f43f5e"/>
        <circle cx="58" cy="46" r="3" fill="#fbbf24"/>
        <rect x="144" y="64" width="34" height="30" rx="6" fill="#f43f5e"/>
        <line x1="144" y1="68" x2="178" y2="68" stroke="#fef08a" stroke-width="3"/>
        <circle cx="204" cy="44" r="11" fill="#fbbf24"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'rio-item-1', name: 'Palm-Tree Fairy Bulb', emoji: '🌴', spot: 'Glowing among the tropical palm leaves' },
      { id: 'rio-item-2', name: 'Golden Samba Beat', emoji: '🥁', spot: 'Beating right beside the bright holiday drum' },
      { id: 'rio-item-3', name: 'Carnival Star Ornament', emoji: '🌟', spot: 'Shining above the warm Rio coastline' },
    ],
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    emoji: '🇺🇸',
    themeBadge: 'Rockefeller Tree, Ice Rink & Broadway',
    theme: {
      bannerBg: 'from-[#FFF0F5] via-[#EBF6FF] to-[#FFF8DB]',
      cardBorder: 'border-rose-200',
      accentText: 'text-rose-800',
      accentBg: 'bg-rose-50',
      badgeBg: 'bg-rose-100 text-rose-900',
    },
    stampTitle: 'Fifth Avenue Holiday Stamp',
    stampMotto: 'Happy Holidays from New York!',
    magicRelic: {
      id: 'relic-nyc',
      name: 'Rockefeller Angel Star',
      emoji: '🌟',
      power: 'Shines bright over busy holiday avenues and guides lost gifts home.',
    },
    festiveTradition:
      'New York shines with the giant Rockefeller Center Christmas Tree, outdoor ice skating rinks, dazzling Fifth Avenue holiday windows, festive shopping, and Christmas-season Broadway shows.',
    illustrationSvg: `
      <svg viewBox="0 0 240 120" class="w-full h-28 rounded-2xl bg-gradient-to-r from-rose-100 via-sky-50 to-amber-100 border border-white">
        <rect x="0" y="94" width="240" height="26" fill="#e0f2fe" />
        <rect x="20" y="42" width="26" height="52" rx="3" fill="#cbd5e1"/>
        <rect x="190" y="34" width="30" height="60" rx="3" fill="#cbd5e1"/>
        <polygon points="118,22 98,52 138,52" fill="#059669"/>
        <polygon points="118,40 92,72 144,72" fill="#047857"/>
        <polygon points="118,58 86,92 150,92" fill="#065f46"/>
        <circle cx="118" cy="17" r="6" fill="#fbbf24"/>
        <circle cx="106" cy="50" r="3" fill="#fef08a"/>
        <circle cx="130" cy="66" r="3" fill="#f43f5e"/>
        <rect x="56" y="76" width="24" height="18" rx="4" fill="#fb7185"/>
      </svg>
    `,
    hiddenItems: [
      { id: 'nyc-item-1', name: 'Top-of-Tree Starburst', emoji: '⭐', spot: 'Gleaming right at the crown of the big holiday tree' },
      { id: 'nyc-item-2', name: 'Rink-Side Ribbon Skate', emoji: '⛸️', spot: 'Tucked near the festive red gift box by the skyline' },
      { id: 'nyc-item-3', name: 'Broadway Playbill Bell', emoji: '🎭', spot: 'Shining beside the tall holiday tower lights' },
    ],
  },
];
