import * as THREE from 'three';

export interface CityGeoCoord {
  id: string;
  lat: number;
  lon: number;
}

export const GLOBE_RADIUS = 1.35;

export const ROUTE_ORDER = [
  'london',
  'paris',
  'vienna',
  'lapland',
  'tokyo',
  'sydney',
  'rio',
  'new-york',
] as const;

export const CITY_GEO_COORDS: Record<string, CityGeoCoord> = {
  london: { id: 'london', lat: 51.51, lon: -0.13 },
  paris: { id: 'paris', lat: 48.86, lon: 2.35 },
  vienna: { id: 'vienna', lat: 48.21, lon: 16.37 },
  lapland: { id: 'lapland', lat: 66.5, lon: 25.73 },
  tokyo: { id: 'tokyo', lat: 35.68, lon: 139.65 },
  sydney: { id: 'sydney', lat: -33.87, lon: 151.21 },
  rio: { id: 'rio', lat: -22.91, lon: -43.17 },
  'new-york': { id: 'new-york', lat: 40.71, lon: -74.01 },
};

/**
 * Matches Three.js SphereGeometry UV mapping exactly:
 * u = (lon + 180) / 360 -> phi = degToRad(lon + 180)
 * theta = degToRad(90 - lat)
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number,
  target = new THREE.Vector3()
): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(lon + 180);
  const theta = THREE.MathUtils.degToRad(90 - lat);
  target.set(
    -radius * Math.sin(theta) * Math.cos(phi),
    radius * Math.cos(theta),
    radius * Math.sin(theta) * Math.sin(phi)
  );
  return target;
}

// Stylized [lon, lat] polygons for crisp storybook continents
const CONTINENT_POLYGONS: Array<{
  coords: Array<[number, number]>;
  isSnowy?: boolean;
}> = [
  // North America + Central America
  {
    coords: [
      [-168, 65], [-160, 71], [-140, 70], [-125, 72], [-100, 70], [-82, 68],
      [-65, 62], [-54, 52], [-64, 45], [-74, 40], [-81, 30], [-82, 25],
      [-89, 21], [-83, 14], [-78, 9], [-83, 8], [-92, 14], [-105, 19],
      [-112, 27], [-118, 33], [-124, 41], [-125, 49], [-136, 57], [-152, 60],
      [-164, 56],
    ],
  },
  // Greenland (snow-dusted Arctic)
  {
    isSnowy: true,
    coords: [
      [-55, 60], [-42, 61], [-32, 69], [-19, 77], [-28, 83], [-52, 82],
      [-70, 77], [-58, 71],
    ],
  },
  // South America
  {
    coords: [
      [-80, 10], [-72, 12], [-61, 10], [-50, 1], [-35, -6], [-38, -14],
      [-41, -22], [-49, -28], [-55, -35], [-64, -42], [-68, -54], [-74, -52],
      [-74, -40], [-71, -30], [-71, -18], [-81, -5],
    ],
  },
  // Great Britain & Ireland
  {
    coords: [
      [-6, 50], [1.6, 51], [1.4, 53], [-2, 57.5], [-6, 58.5], [-6, 54],
    ],
  },
  {
    coords: [
      [-10.2, 51.6], [-6.1, 52.2], [-6, 55.1], [-9.8, 54.4],
    ],
  },
  // Continental Europe & Scandinavia / Lapland
  {
    coords: [
      [-9, 37], [-9, 43], [-2, 43.5], [-4.5, 48.2], [2, 51], [8, 54],
      [8.5, 57], [5.5, 60.5], [10, 64], [18, 69], [28, 71], [36, 68],
      [42, 66], [42, 55], [37, 46], [29, 41], [23, 37], [18, 40],
      [15, 38], [12, 43], [8, 44], [3, 42], [-5, 36],
    ],
  },
  // Africa
  {
    coords: [
      [-17, 15], [-16, 26], [-6, 36], [10, 37], [12, 33], [24, 32],
      [33, 31], [38, 22], [43, 12], [51, 12], [46, 2], [41, -10],
      [36, -24], [28, -33], [18, -35], [15, -24], [12, -14], [9, -2],
      [8, 4], [-5, 5], [-14, 9],
    ],
  },
  // Madagascar
  {
    coords: [
      [44, -25], [47, -25], [50, -15], [48, -13], [44, -19],
    ],
  },
  // Asia + Middle East + India + Indochina
  {
    coords: [
      [28, 41], [41, 43], [42, 55], [42, 66], [62, 70], [95, 76],
      [135, 72], [172, 66], [162, 59], [142, 54], [132, 43], [128, 35],
      [122, 39], [120, 31], [121, 23], [109, 20], [108, 12], [103, 2],
      [98, 10], [96, 17], [89, 22], [80, 14], [77, 8], [72, 20],
      [66, 25], [56, 26], [58, 21], [52, 15], [44, 13], [36, 27],
      [35, 35],
    ],
  },
  // Japan Archipelago
  {
    coords: [
      [130, 31], [134, 33], [138, 35], [141, 38], [145, 43], [142, 45],
      [139, 41], [136, 37], [131, 34],
    ],
  },
  // Indonesia / Borneo / New Guinea stylized islands
  {
    coords: [
      [96, 5], [105, -2], [114, -8], [105, -7], [99, 1],
    ],
  },
  {
    coords: [
      [110, -3], [118, -3], [118, 5], [112, 4],
    ],
  },
  {
    coords: [
      [132, -2], [146, -8], [149, -10], [138, -4],
    ],
  },
  // Australia
  {
    coords: [
      [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [147, -18],
      [153, -27], [151, -34], [147, -38], [138, -36], [129, -32], [115, -34],
      [113, -27],
    ],
  },
  // New Zealand
  {
    coords: [
      [167, -46], [174, -41], [178, -37], [174, -36], [170, -42],
    ],
  },
  // Antarctica (snow cap)
  {
    isSnowy: true,
    coords: [
      [-180, -72], [-120, -74], [-65, -65], [-30, -73], [30, -70],
      [90, -68], [150, -72], [180, -72], [180, -90], [-180, -90],
    ],
  },
];

function lonToX(lon: number, width: number): number {
  return ((lon + 180) / 360) * width;
}

function latToY(lat: number, height: number): number {
  return ((90 - lat) / 180) * height;
}

export interface GlobeTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export function createGlobeTextures(maxAnisotropy: number): GlobeTextureSet {
  const width = 2048;
  const height = 1024;

  // 1. Albedo / Color Canvas (sRGB)
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  // Luminous pastel icy-blue ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#DCEFFA');
  oceanGrad.addColorStop(0.18, '#B8E0F7');
  oceanGrad.addColorStop(0.5, '#9BD3F2');
  oceanGrad.addColorStop(0.82, '#B5E2F5');
  oceanGrad.addColorStop(1, '#E4F3FC');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft ocean wave / current bands for subtle organic depth
  ctx.save();
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 24; i++) {
    const y = (i / 24) * height;
    const bandGrad = ctx.createLinearGradient(0, y, width, y + 28);
    bandGrad.addColorStop(0, '#E8F7FF');
    bandGrad.addColorStop(0.5, '#A6DBF5');
    bandGrad.addColorStop(1, '#E8F7FF');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(0, y, width, 12);
  }
  ctx.restore();

  // Subtle champagne-gold latitude / longitude graticule lines
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 1.5;
  for (let lon = -150; lon <= 150; lon += 30) {
    const x = lonToX(lon, width);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = latToY(lat, height);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  // Arctic Circle festive champagne dash
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.38)';
  ctx.setLineDash([10, 10]);
  ctx.lineWidth = 2;
  const arcticY = latToY(66.5, height);
  ctx.beginPath();
  ctx.moveTo(0, arcticY);
  ctx.lineTo(width, arcticY);
  ctx.stroke();
  ctx.restore();

  // Soft turquoise shallow-water halo around continents
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    poly.coords.forEach(([lon, lat], i) => {
      const x = lonToX(lon, width);
      const y = latToY(lat, height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(130, 214, 224, 0.45)';
    ctx.lineWidth = 22;
    ctx.stroke();
  }
  ctx.restore();

  // Warm Storybook Landmasses + Snow-dusted Northern Regions
  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    poly.coords.forEach(([lon, lat], i) => {
      const x = lonToX(lon, width);
      const y = latToY(lat, height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    if (poly.isSnowy) {
      const snowGrad = ctx.createLinearGradient(0, 0, 0, height);
      snowGrad.addColorStop(0, '#FFFFFF');
      snowGrad.addColorStop(1, '#EFF7FC');
      ctx.fillStyle = snowGrad;
    } else {
      const landGrad = ctx.createLinearGradient(0, 0, 0, height);
      landGrad.addColorStop(0, '#FFFFFF'); // snowy far north
      landGrad.addColorStop(0.18, '#FAF5E8'); // warm winter ivory
      landGrad.addColorStop(0.5, '#EFE3C8'); // storybook parchment
      landGrad.addColorStop(0.8, '#F6ECD4'); // sunlit southern ivory
      landGrad.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = landGrad;
    }
    ctx.fill();

    // Crisp champagne shoreline
    ctx.strokeStyle = poly.isSnowy ? '#D6E8F5' : '#D4BF94';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Soft decorative winter speckles over northern latitudes (above 52 deg N)
  ctx.save();
  for (let i = 0; i < 160; i++) {
    const rx = ((i * 197) % width);
    const ry = ((i * 83) % Math.floor(latToY(52, height)));
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.arc(rx, ry, (i % 3) + 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Bump Map & Roughness Map (Linear space)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 1024;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#383838'; // oceans recessed
  bCtx.fillRect(0, 0, 1024, 512);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 1024;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#4A4A4A'; // oceans glossy (0.29 roughness)
  rCtx.fillRect(0, 0, 1024, 512);

  for (const poly of CONTINENT_POLYGONS) {
    // Bump raised
    bCtx.beginPath();
    poly.coords.forEach(([lon, lat], i) => {
      const x = lonToX(lon, 1024);
      const y = latToY(lat, 512);
      if (i === 0) bCtx.moveTo(x, y);
      else bCtx.lineTo(x, y);
    });
    bCtx.closePath();
    bCtx.fillStyle = poly.isSnowy ? '#E5E5E5' : '#C8C8C8';
    bCtx.fill();

    // Roughness matte paper/clay on continents (0.82 roughness)
    rCtx.beginPath();
    poly.coords.forEach(([lon, lat], i) => {
      const x = lonToX(lon, 1024);
      const y = latToY(lat, 512);
      if (i === 0) rCtx.moveTo(x, y);
      else rCtx.lineTo(x, y);
    });
    rCtx.closePath();
    rCtx.fillStyle = '#D2D2D2';
    rCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.needsUpdate = true;

  return { map, bumpMap, roughnessMap };
}
