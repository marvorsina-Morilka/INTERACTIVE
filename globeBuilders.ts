import * as THREE from 'three';

/**
 * Composite 10-part 3D Christmas Airlines Jetliner (THREE.Group)
 * Oriented facing +Z forward, +Y up.
 */
export function buildChristmasPlane(): THREE.Group {
  const plane = new THREE.Group();

  const ivoryBodyMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf7,
    roughness: 0.24,
    metalness: 0.12,
  });
  const crimsonTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.28,
    metalness: 0.22,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.2,
    metalness: 0.85,
  });
  const darkGlassMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.08,
    metalness: 0.65,
  });
  const silverEngineMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.25,
    metalness: 0.78,
  });

  // 1. Primary fuselage (Lathe profile along Y then rotated to +Z)
  const fuselageProfile = [
    new THREE.Vector2(0.0, 0.115),
    new THREE.Vector2(0.015, 0.105),
    new THREE.Vector2(0.024, 0.075),
    new THREE.Vector2(0.026, 0.01),
    new THREE.Vector2(0.021, -0.065),
    new THREE.Vector2(0.008, -0.115),
    new THREE.Vector2(0.0, -0.12),
  ];
  const fuselageGeo = new THREE.LatheGeometry(fuselageProfile, 20);
  fuselageGeo.rotateX(Math.PI / 2);
  const fuselage = new THREE.Mesh(fuselageGeo, ivoryBodyMat);
  fuselage.castShadow = true;
  plane.add(fuselage);

  // 2. Crimson belly / nose band
  const bellyBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0265, 0.024, 0.11, 18),
    crimsonTrimMat
  );
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, -0.004, 0.005);
  plane.add(bellyBand);

  // 3. Champagne gold stripe ring
  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.0262, 0.0024, 10, 24),
    goldMat
  );
  goldRing.position.set(0, 0, 0.055);
  plane.add(goldRing);

  // 4. Cockpit windshield visor
  const windshield = new THREE.Mesh(
    new THREE.SphereGeometry(0.02, 16, 12, 0, Math.PI, 0, Math.PI * 0.45),
    darkGlassMat
  );
  windshield.position.set(0, 0.009, 0.078);
  windshield.rotation.x = -0.35;
  plane.add(windshield);

  // 5. Swept Beveled Main Wings (ExtrudeGeometry)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.025);
  wingShape.lineTo(0.145, -0.032);
  wingShape.lineTo(0.145, -0.052);
  wingShape.lineTo(0.015, -0.022);
  wingShape.lineTo(-0.015, -0.022);
  wingShape.lineTo(-0.145, -0.052);
  wingShape.lineTo(-0.145, -0.032);
  wingShape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.0045,
    bevelEnabled: true,
    bevelThickness: 0.0018,
    bevelSize: 0.0018,
    bevelSegments: 2,
  });
  wingGeo.rotateX(Math.PI / 2);
  const wings = new THREE.Mesh(wingGeo, ivoryBodyMat);
  wings.position.set(0, -0.002, 0.015);
  wings.castShadow = true;
  plane.add(wings);

  // 6 & 7. Left & Right Crimson Winglets
  const wingletGeo = new THREE.BoxGeometry(0.004, 0.022, 0.018);
  const leftWinglet = new THREE.Mesh(wingletGeo, crimsonTrimMat);
  leftWinglet.position.set(-0.143, 0.008, -0.025);
  leftWinglet.rotation.z = 0.25;
  plane.add(leftWinglet);

  const rightWinglet = new THREE.Mesh(wingletGeo, crimsonTrimMat);
  rightWinglet.position.set(0.143, 0.008, -0.025);
  rightWinglet.rotation.z = -0.25;
  plane.add(rightWinglet);

  // 8 & 9. Twin Turbofan Engines under wings
  const engineGeo = new THREE.CylinderGeometry(0.0085, 0.0072, 0.032, 14);
  engineGeo.rotateX(Math.PI / 2);
  const leftEngine = new THREE.Mesh(engineGeo, silverEngineMat);
  leftEngine.position.set(-0.052, -0.014, 0.01);
  plane.add(leftEngine);

  const rightEngine = new THREE.Mesh(engineGeo, silverEngineMat);
  rightEngine.position.set(0.052, -0.014, 0.01);
  plane.add(rightEngine);

  // 10. Swept Vertical Tailfin & Horizontal Stabilizer
  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.lineTo(-0.036, 0);
  tailShape.lineTo(-0.056, 0.048);
  tailShape.lineTo(-0.034, 0.048);
  tailShape.closePath();

  const tailGeo = new THREE.ExtrudeGeometry(tailShape, {
    depth: 0.004,
    bevelEnabled: true,
    bevelThickness: 0.0012,
    bevelSize: 0.0012,
    bevelSegments: 2,
  });
  tailGeo.rotateY(Math.PI / 2);
  const tailFin = new THREE.Mesh(tailGeo, crimsonTrimMat);
  tailFin.position.set(-0.002, 0.006, -0.068);
  plane.add(tailFin);

  const hStab = new THREE.Mesh(
    new THREE.BoxGeometry(0.082, 0.0035, 0.018),
    crimsonTrimMat
  );
  hStab.position.set(0, 0.006, -0.095);
  plane.add(hStab);

  // Golden star beacon on tail tip
  const tailBeacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.006, 0),
    goldMat
  );
  tailBeacon.position.set(0, 0.056, -0.112);
  plane.add(tailBeacon);

  return plane;
}

export interface CityPinHandles {
  group: THREE.Group;
  beaconMesh: THREE.Mesh;
  beaconMat: THREE.MeshStandardMaterial;
  ringMesh: THREE.Mesh;
  hitMesh: THREE.Mesh;
}

/**
 * Composite 5-part 3D City Pin oriented along +Y up.
 */
export function buildCityPin(cityId: string): CityPinHandles {
  const group = new THREE.Group();

  const goldBaseMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.22,
    metalness: 0.85,
  });

  // 1. Grounding brass pedestal collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.028, 0.01, 18),
    goldBaseMat
  );
  collar.position.y = 0.005;
  group.add(collar);

  // 2. Spire stem
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005, 0.007, 0.055, 12),
    goldBaseMat
  );
  stem.position.y = 0.036;
  group.add(stem);

  // 3. Faceted jewel beacon head
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.25,
    roughness: 0.18,
    metalness: 0.45,
  });
  const beaconMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.028, 0),
    beaconMat
  );
  beaconMesh.position.y = 0.082;
  beaconMesh.castShadow = true;
  group.add(beaconMesh);

  // 4. Orbiting gold selection halo
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.85,
  });
  const ringMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.044, 0.0045, 10, 28),
    ringMat
  );
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = 0.014;
  ringMesh.visible = false;
  group.add(ringMesh);

  // 5. Generous invisible hit collider on layer 1 for raycasting
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.095, 12, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 0.06;
  hitMesh.layers.set(1);
  hitMesh.userData.cityId = cityId;
  group.add(hitMesh);

  return { group, beaconMesh, beaconMat, ringMesh, hitMesh };
}

/**
 * Great-circle elevated 3D CatmullRomCurve3 between two surface points
 */
export function buildFlightArcCurve(
  from: THREE.Vector3,
  to: THREE.Vector3,
  globeRadius: number
): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  const steps = 28;
  const chordDist = from.distanceTo(to);
  const maxArcHeight = Math.min(0.42, 0.08 + chordDist * 0.16);

  const aNorm = from.clone().normalize();
  const bNorm = to.clone().normalize();
  const angle = aNorm.angleTo(bNorm);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Spherical linear interpolation direction
    const dir = new THREE.Vector3();
    if (angle < 0.001) {
      dir.copy(aNorm);
    } else {
      const sinTotal = Math.sin(angle);
      const wA = Math.sin((1 - t) * angle) / sinTotal;
      const wB = Math.sin(t * angle) / sinTotal;
      dir.addScaledVector(aNorm, wA).addScaledVector(bNorm, wB).normalize();
    }
    const elevation = Math.sin(t * Math.PI) * maxArcHeight;
    points.push(dir.multiplyScalar(globeRadius + 0.018 + elevation));
  }

  return new THREE.CatmullRomCurve3(points);
}
