import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Globe2, Pause, Plane, Play, RotateCcw, Stamp } from 'lucide-react';
import { CITIES_DATA } from '../data';
import { AppState } from '../types/adventure';
import {
  CITY_GEO_COORDS,
  GLOBE_RADIUS,
  ROUTE_ORDER,
  createGlobeTextures,
  latLonToVector3,
} from '../utils/globeGeography';
import {
  CityPinHandles,
  buildChristmasPlane,
  buildCityPin,
  buildFlightArcCurve,
} from '../utils/globeBuilders';

interface WorldRouteMapProps {
  state: AppState;
  onSelectCity: (cityId: string) => void;
}

// Pre-allocated scratch math objects (zero GC in render loop)
const _up = new THREE.Vector3(0, 1, 0);
const _camDir = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _pinTipWorld = new THREE.Vector3();
const _pinNormal = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _planePos = new THREE.Vector3();
const _planeNext = new THREE.Vector3();
const _planeNormal = new THREE.Vector3();
const _planeTangent = new THREE.Vector3();
const _planeBinormal = new THREE.Vector3();
const _planeMat = new THREE.Matrix4();

function createSnowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.45, 'rgba(224, 244, 255, 0.85)');
  grad.addColorStop(1, 'rgba(224, 244, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const WorldRouteMap: React.FC<WorldRouteMapProps> = ({ state, onSelectCity }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onSelectCityRef = useRef(onSelectCity);
  onSelectCityRef.current = onSelectCity;

  const selectedCityRef = useRef(state.selectedCityId);
  const unlockedStampsRef = useRef(state.unlockedStamps);
  unlockedStampsRef.current = state.unlockedStamps;

  const [autoSpin, setAutoSpin] = useState(true);
  const autoSpinRef = useRef(true);
  autoSpinRef.current = autoSpin;

  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Trigger refs for imperative camera focus & flight transitions
  const focusCityTriggerRef = useRef<((cityId: string, animatePlane?: boolean) => void) | null>(
    null
  );
  const resetViewTriggerRef = useRef<(() => void) | null>(null);
  const syncPinStylesRef = useRef<(() => void) | null>(null);

  // Sync pin visual colors & camera flight when selected city or stamps change
  useEffect(() => {
    const prevId = selectedCityRef.current;
    selectedCityRef.current = state.selectedCityId;
    syncPinStylesRef.current?.();
    if (prevId !== state.selectedCityId) {
      focusCityTriggerRef.current?.(state.selectedCityId, true);
    }
  }, [state.selectedCityId, state.unlockedStamps]);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    // Software WebGL probe per Three.js directives
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl =
          probeCanvas.getContext('webgl2') ||
          (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = mount.clientWidth || 960;
    const height = mount.clientHeight || 520;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeaf5ff);
    scene.fog = new THREE.FogExp2(0xeaf5ff, 0.042);

    // Studio environment reflection for metallic brass, gold flight arcs, and jetliner
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    // Start aimed gently toward Europe / Atlantic so London, Paris, Vienna, Lapland & New York greet user
    const initialNormal = latLonToVector3(44, 8, 1);
    camera.position.copy(initialNormal).multiplyScalar(3.45);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 2.35;
    controls.maxDistance = 5.1;
    controls.rotateSpeed = 0.7;
    controls.zoomSpeed = 0.85;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = !isSoftwareGl && autoSpinRef.current;
    controls.autoRotateSpeed = 0.45;

    // 3-Point Warm / Cool Festive Lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xf6ebd4, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.85);
    keyLight.position.set(4.5, 4.2, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    const d = 2.4;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.85);
    rimLight.position.set(-4.0, -1.5, -3.5);
    scene.add(rimLight);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Earth Globe Sphere with procedural 2K storybook textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const globeTextures = createGlobeTextures(maxAniso);
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 72, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: globeTextures.map,
      bumpMap: globeTextures.bumpMap,
      bumpScale: 0.022,
      roughnessMap: globeTextures.roughnessMap,
      roughness: 0.9,
      metalness: 0.05,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.receiveShadow = !isSoftwareGl;
    globeGroup.add(earthMesh);

    // 2. Soft Luminous Pastel Atmosphere Rim Shell
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.055, 48, 36);
    const atmoMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        glowColor: { value: new THREE.Color(0x7dd3fc) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float rim = pow(0.62 - dot(vNormal, normalize(vViewPos)), 2.6);
          gl_FragColor = vec4(glowColor, clamp(rim * 0.65, 0.0, 0.45));
        }
      `,
    });
    const atmosphere = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmosphere);

    // 3. Subtle Champagne Orbital Ring around the globe
    const orbitRingGeo = new THREE.TorusGeometry(GLOBE_RADIUS * 1.24, 0.004, 10, 120);
    const orbitRingMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
      opacity: 0.45,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.rotation.y = Math.PI * 0.14;
    globeGroup.add(orbitRing);

    // 4. Curved Great-Circle Gold Flight Arcs between the 8 stops
    const routeCurves: Record<string, THREE.CatmullRomCurve3> = {};
    const arcGeos: THREE.BufferGeometry[] = [];
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.72,
    });

    for (let i = 0; i < ROUTE_ORDER.length - 1; i++) {
      const fromId = ROUTE_ORDER[i];
      const toId = ROUTE_ORDER[i + 1];
      const fromCoord = CITY_GEO_COORDS[fromId];
      const toCoord = CITY_GEO_COORDS[toId];
      const pA = latLonToVector3(fromCoord.lat, fromCoord.lon, GLOBE_RADIUS);
      const pB = latLonToVector3(toCoord.lat, toCoord.lon, GLOBE_RADIUS);
      const curve = buildFlightArcCurve(pA, pB, GLOBE_RADIUS);
      routeCurves[`${fromId}->${toId}`] = curve;
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.0065, 8, false);
      arcGeos.push(tubeGeo);
      const tubeMesh = new THREE.Mesh(tubeGeo, arcMat);
      globeGroup.add(tubeMesh);
    }

    // 5. Composite 3D City Pins for all 8 stops
    const pinMap: Record<string, CityPinHandles> = {};
    const hitMeshes: THREE.Object3D[] = [];
    const pinNormals: Record<string, THREE.Vector3> = {};
    const pinTipsLocal: Record<string, THREE.Vector3> = {};

    for (const city of CITIES_DATA) {
      const geo = CITY_GEO_COORDS[city.id];
      if (!geo) continue;
      const pin = buildCityPin(city.id);
      const surfPos = latLonToVector3(geo.lat, geo.lon, GLOBE_RADIUS - 0.004);
      const normal = surfPos.clone().normalize();
      pinNormals[city.id] = normal;
      pinTipsLocal[city.id] = normal.clone().multiplyScalar(GLOBE_RADIUS + 0.13);

      pin.group.position.copy(surfPos);
      pin.group.quaternion.setFromUnitVectors(_up, normal);

      globeGroup.add(pin.group);
      pinMap[city.id] = pin;
      hitMeshes.push(pin.hitMesh);
    }

    const syncPinStyles = () => {
      const activeId = selectedCityRef.current;
      const stamps = unlockedStampsRef.current;
      for (const [cityId, pin] of Object.entries(pinMap)) {
        const isActive = cityId === activeId;
        const isStamped = stamps.includes(cityId);
        if (isActive) {
          pin.beaconMat.color.setHex(0xe11d48);
          pin.beaconMat.emissive.setHex(0xe11d48);
          pin.beaconMat.emissiveIntensity = 0.55;
          pin.ringMesh.visible = true;
          pin.group.scale.setScalar(1.25);
        } else if (isStamped) {
          pin.beaconMat.color.setHex(0x059669);
          pin.beaconMat.emissive.setHex(0x10b981);
          pin.beaconMat.emissiveIntensity = 0.3;
          pin.ringMesh.visible = false;
          pin.group.scale.setScalar(1.0);
        } else {
          pin.beaconMat.color.setHex(0xd97706);
          pin.beaconMat.emissive.setHex(0xf59e0b);
          pin.beaconMat.emissiveIntensity = 0.2;
          pin.ringMesh.visible = false;
          pin.group.scale.setScalar(1.0);
        }
      }
    };
    syncPinStylesRef.current = syncPinStyles;
    syncPinStyles();

    // 6. Composite 10-part 3D Christmas Airlines Jetliner
    const planeGroup = buildChristmasPlane();
    globeGroup.add(planeGroup);

    // 7. Gentle 3D Falling Snow Motes
    const snowCount = 120;
    const snowPositions = new Float32Array(snowCount * 3);
    const snowSpeeds = new Float32Array(snowCount);
    for (let i = 0; i < snowCount; i++) {
      const r = 1.65 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI;
      const phi = Math.random() * Math.PI * 2;
      snowPositions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
      snowPositions[i * 3 + 1] = r * Math.cos(theta);
      snowPositions[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
      snowSpeeds[i] = 0.08 + Math.random() * 0.14;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowTexture = createSnowSpriteTexture();
    const snowMat = new THREE.PointsMaterial({
      size: 0.055,
      map: snowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      color: 0xffffff,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // Camera Flight & Airplane Flight State
    let camFlightActive = false;
    const camTargetDir = initialNormal.clone();

    let activeFlightCurve: THREE.CatmullRomCurve3 | null = null;
    let flightProgress = 1;
    let lastPlaneCityId = selectedCityRef.current;

    const focusCity = (cityId: string, animatePlane = false) => {
      const coord = CITY_GEO_COORDS[cityId];
      if (!coord) return;
      latLonToVector3(coord.lat, coord.lon, 1, camTargetDir);
      camFlightActive = true;

      if (animatePlane && lastPlaneCityId !== cityId) {
        const fromCoord = CITY_GEO_COORDS[lastPlaneCityId] ?? coord;
        const pA = latLonToVector3(fromCoord.lat, fromCoord.lon, GLOBE_RADIUS);
        const pB = latLonToVector3(coord.lat, coord.lon, GLOBE_RADIUS);
        activeFlightCurve = buildFlightArcCurve(pA, pB, GLOBE_RADIUS);
        flightProgress = 0;
        lastPlaneCityId = cityId;
      }
    };
    focusCityTriggerRef.current = focusCity;

    resetViewTriggerRef.current = () => {
      const coord = CITY_GEO_COORDS[selectedCityRef.current] ?? CITY_GEO_COORDS.london;
      latLonToVector3(coord.lat, coord.lon, 1, camTargetDir);
      camFlightActive = true;
    };

    // Cancel camera glide cleanly if user interacts manually
    const handleControlsStart = () => {
      camFlightActive = false;
    };
    controls.addEventListener('start', handleControlsStart);

    // Raycasting on layer 1 for 3D pin click & hover
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;
    let hoveredCityId: string | null = null;
    let lastHoverCheck = 0;

    const updatePointerNdc = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist > 6) return; // orbit drag, not a tap
      updatePointerNdc(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const cityId = hits[0].object.userData.cityId as string | undefined;
        if (cityId) {
          onSelectCityRef.current(cityId);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      updatePointerNdc(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitCity = hits.length > 0 ? (hits[0].object.userData.cityId as string) : null;
      if (hitCity !== hoveredCityId) {
        hoveredCityId = hitCity;
        renderer.domElement.style.cursor = hitCity ? 'pointer' : 'grab';
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // ResizeObserver for crisp responsive viewport
    const resizeObserver = new ResizeObserver(() => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(mount);

    // Pre-compile shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop (paced properly on software WebGL via afterDraw)
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const stateVal = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (stateVal === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Update OrbitControls auto-rotate based on state and camera flight
      controls.autoRotate = !isSoftwareGl && autoSpinRef.current && !camFlightActive && !hoveredCityId;

      // Smooth exponential camera glide toward target city
      if (camFlightActive) {
        const currentDist = camera.position.length();
        const desiredDist = THREE.MathUtils.clamp(currentDist, 2.75, 3.65);
        const dampedDist = THREE.MathUtils.damp(currentDist, desiredDist, 4.5, delta);

        _camDir.copy(camera.position).normalize();
        _targetCamPos.copy(camTargetDir).normalize();
        const dot = _camDir.dot(_targetCamPos);

        _camDir.lerp(_targetCamPos, 1 - Math.exp(-5.0 * delta)).normalize();
        camera.position.copy(_camDir).multiplyScalar(dampedDist);
        camera.lookAt(0, 0, 0);

        if (dot > 0.9985 && Math.abs(dampedDist - desiredDist) < 0.02) {
          camFlightActive = false;
        }
      }

      controls.update();

      // Gentle pin beacon bob & active halo rotation
      for (const [cityId, pin] of Object.entries(pinMap)) {
        const isActive = cityId === selectedCityRef.current;
        if (isActive) {
          pin.beaconMesh.rotation.y = elapsed * 1.8;
          pin.ringMesh.rotation.z = elapsed * 1.4;
          const pulseScale = 1 + Math.sin(elapsed * 3.2) * 0.09;
          pin.ringMesh.scale.setScalar(pulseScale);
        } else {
          pin.beaconMesh.rotation.y = elapsed * 0.55;
        }
      }

      // Animate Christmas Airlines 3D jetliner along active leg or festive orbit above selected city
      if (activeFlightCurve && flightProgress < 1) {
        flightProgress = Math.min(1, flightProgress + delta * 0.52);
        const easedT = flightProgress < 0.5
          ? 2 * flightProgress * flightProgress
          : 1 - Math.pow(-2 * flightProgress + 2, 2) / 2;

        activeFlightCurve.getPointAt(easedT, _planePos);
        activeFlightCurve.getPointAt(Math.min(1, easedT + 0.015), _planeNext);

        _planeTangent.subVectors(_planeNext, _planePos).normalize();
        _planeNormal.copy(_planePos).normalize();
        _planeBinormal.crossVectors(_planeNormal, _planeTangent).normalize();
        _planeNormal.crossVectors(_planeTangent, _planeBinormal).normalize();

        _planeMat.makeBasis(_planeBinormal, _planeNormal, _planeTangent);
        planeGroup.position.copy(_planePos);
        planeGroup.quaternion.setFromRotationMatrix(_planeMat);
      } else {
        // Gentle holding orbit above the currently selected destination
        const activeCoord = CITY_GEO_COORDS[selectedCityRef.current] ?? CITY_GEO_COORDS.london;
        latLonToVector3(activeCoord.lat, activeCoord.lon, GLOBE_RADIUS + 0.145, _planePos);
        _planeNormal.copy(_planePos).normalize();

        // Compute stable tangent frame around normal
        _planeBinormal.set(0, 1, 0);
        if (Math.abs(_planeNormal.dot(_planeBinormal)) > 0.92) {
          _planeBinormal.set(1, 0, 0);
        }
        _planeTangent.crossVectors(_planeBinormal, _planeNormal).normalize();
        _planeBinormal.crossVectors(_planeNormal, _planeTangent).normalize();

        const orbitAngle = elapsed * 0.95;
        const orbitR = 0.095;
        const cosA = Math.cos(orbitAngle);
        const sinA = Math.sin(orbitAngle);

        planeGroup.position
          .copy(_planePos)
          .addScaledVector(_planeTangent, cosA * orbitR)
          .addScaledVector(_planeBinormal, sinA * orbitR);

        // Tangent direction of circle
        const dirVec = _projVec
          .set(0, 0, 0)
          .addScaledVector(_planeTangent, -sinA)
          .addScaledVector(_planeBinormal, cosA)
          .normalize();
        const rightVec = _targetCamPos.crossVectors(_planeNormal, dirVec).normalize();
        _planeMat.makeBasis(rightVec, _planeNormal, dirVec);
        planeGroup.quaternion.setFromRotationMatrix(_planeMat);
        planeGroup.rotateZ(0.24); // gentle festive bank inward
      }

      // Gently drift snow motes downward
      const posAttr = snowGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < snowCount; i++) {
        let y = posAttr.getY(i) - snowSpeeds[i] * delta;
        if (y < -2.3) y = 2.3;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      snowPoints.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);

      // Project 3D city pin tips onto 2D semantic DOM label positions
      const cw = mount.clientWidth;
      const ch = mount.clientHeight;
      _camDir.copy(camera.position).normalize();

      for (const city of CITIES_DATA) {
        const btn = labelRefs.current[city.id];
        const normal = pinNormals[city.id];
        const tipLocal = pinTipsLocal[city.id];
        if (!btn || !normal || !tipLocal) continue;

        _pinNormal.copy(normal);
        const facing = _pinNormal.dot(_camDir);

        if (facing < 0.08) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
          continue;
        }

        _pinTipWorld.copy(tipLocal);
        _projVec.copy(_pinTipWorld).project(camera);

        const sx = ((_projVec.x + 1) * 0.5) * cw;
        const sy = ((-_projVec.y + 1) * 0.5) * ch;

        const edgeFade = THREE.MathUtils.smoothstep(facing, 0.08, 0.34);
        btn.style.opacity = edgeFade.toFixed(2);
        btn.style.pointerEvents = edgeFade > 0.35 ? 'auto' : 'none';
        btn.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      // Dispose geometries, materials, and textures
      globeTextures.map.dispose();
      globeTextures.bumpMap.dispose();
      globeTextures.roughnessMap.dispose();
      snowTexture.dispose();
      envTex.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      arcGeos.forEach((g) => g.dispose());
      arcMat.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material?.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative rounded-3xl border border-[#E5DCCB] bg-gradient-to-br from-[#EAF5FF] via-[#FFFDF7] to-[#E6F8F5] overflow-hidden shadow-sm"
    >
      {/* Header Row */}
      <div className="px-6 pt-5 pb-3 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DCCB]/60 bg-[#FFFDF7]/85">
        <div>
          <p className="text-xs font-semibold text-sky-800 tracking-wide flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-sky-700" />
            Interactive 3D Flight Globe · Drag to rotate, scroll to zoom, click any city
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Around the World in 8 Holiday Stops
          </h3>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
          <span>{state.unlockedStamps.length}/8 City Stamps</span>
          <span aria-hidden="true">·</span>
          <span>{state.collectedRelics.length}/7 Relics</span>
        </div>
      </div>

      {/* 3D Globe Stage */}
      <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] select-none overflow-hidden">
        {!webglUnavailable ? (
          <>
            {/* Isolated WebGL mount container */}
            <div ref={mountRef} className="w-full h-full" />

            {/* Projected Semantic DOM City Badges (zero backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-10">
              {CITIES_DATA.map((city) => {
                const isActive = city.id === state.selectedCityId;
                const doneCount = city.missions.filter((m) =>
                  state.completedMissions.includes(m.id)
                ).length;
                const hasStamp = state.unlockedStamps.includes(city.id);

                return (
                  <button
                    key={city.id}
                    ref={(el) => {
                      labelRefs.current[city.id] = el;
                    }}
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    style={{ opacity: 0, left: 0, top: 0 }}
                    className={`pointer-events-auto absolute inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold whitespace-nowrap shadow-md transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-rose-600 text-white border-rose-500 z-20'
                        : hasStamp
                          ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700'
                          : 'bg-white/95 text-slate-900 border-[#E5DCCB] hover:border-sky-500 hover:text-sky-900'
                    }`}
                  >
                    {isActive ? (
                      <Plane className="w-3 h-3 shrink-0" />
                    ) : hasStamp ? (
                      <Stamp className="w-3 h-3 shrink-0" />
                    ) : null}
                    <span>{city.name}</span>
                    <span className="opacity-85 tabular-nums">
                      {hasStamp ? '✓' : `${doneCount}/3`}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          /* Graceful Styled Fallback if WebGL is unavailable */
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAF5FF] to-[#FFFDF7]">
            <Globe2 className="w-12 h-12 text-sky-700 mb-3" />
            <p className="font-display text-xl font-bold text-slate-900 mb-1">
              Select Your Holiday Destination
            </p>
            <p className="text-sm text-slate-600 max-w-md">
              Choose any stop below to board Christmas Airlines and explore its speaking missions.
            </p>
          </div>
        )}

        {/* Unified Compact Bottom Dock (No backdrop-blur over WebGL) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 px-3 sm:px-6 flex justify-center z-20">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-[#FFFDF7]/95 border border-[#E5DCCB] shadow-md max-w-full">
            {CITIES_DATA.map((city) => {
              const isActive = city.id === state.selectedCityId;
              const hasStamp = state.unlockedStamps.includes(city.id);
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onSelectCity(city.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-xs'
                      : hasStamp
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-sky-900'
                  }`}
                >
                  {city.name}
                </button>
              );
            })}

            <span className="hidden sm:inline-block h-4 w-px bg-[#E5DCCB] mx-0.5" />

            <button
              type="button"
              onClick={() => setAutoSpin((prev) => !prev)}
              title={autoSpin ? 'Pause globe rotation' : 'Resume globe rotation'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{autoSpin ? 'Pause' : 'Spin'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetViewTriggerRef.current?.()}
              title="Center active destination"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-sky-800 hover:bg-sky-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Center</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
