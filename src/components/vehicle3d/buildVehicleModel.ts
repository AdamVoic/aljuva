import * as THREE from 'three';
import type { VehicleSystemId } from '../../data/businessData';

export interface VehicleModelRig {
  root: THREE.Group;
  bodyShellGroup: THREE.Group;
  bodyPaintMaterials: THREE.MeshPhysicalMaterial[];
  glassMaterials: THREE.MeshPhysicalMaterial[];
  hoodGroup: THREE.Group;
  systemGroups: Record<VehicleSystemId, THREE.Group>;
  explodeParts: {
    group: THREE.Object3D;
    basePos: THREE.Vector3;
    explodeOffset: THREE.Vector3;
    system: VehicleSystemId | 'body';
  }[];
  highlightMaterials: Record<
    VehicleSystemId,
    {
      material: THREE.MeshStandardMaterial;
      baseEmissive: THREE.Color;
      baseIntensity: number;
    }[]
  >;
  dispose: () => void;
}

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c8ced6';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 420; i++) {
    const y = Math.random() * 256;
    const alpha = 0.04 + Math.random() * 0.08;
    const shade = Math.random() > 0.5 ? 255 : 130;
    ctx.fillStyle = `rgba(${shade},${shade},${shade},${alpha})`;
    ctx.fillRect(0, y, 256, 1 + Math.random() * 1.2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createBrakeRotorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#8d96a1';
  ctx.fillRect(0, 0, 512, 512);

  for (let r = 80; r < 248; r += 2) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const v = 135 + Math.sin(r * 0.55) * 18;
    ctx.strokeStyle = `rgb(${v},${v + 4},${v + 9})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Ventilation slots and subtle cross-drilled dots
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.strokeStyle = '#3c434d';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(128, -8);
    ctx.lineTo(222, 18);
    ctx.stroke();

    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = '#292e36';
      ctx.beginPath();
      ctx.arc(135 + k * 34, 24 + k * 4, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createPlatformTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const cx = 512;
  const cy = 512;

  const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 512);
  grad.addColorStop(0, '#272f3a');
  grad.addColorStop(0.68, '#1d242d');
  grad.addColorStop(1, '#141920');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle concentric inspection rings
  ctx.strokeStyle = 'rgba(220, 227, 234, 0.14)';
  ctx.lineWidth = 2;
  [210, 320, 420, 488].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Technical degree ticks on outer ring
  ctx.strokeStyle = 'rgba(243, 154, 40, 0.35)';
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const inner = i % 3 === 0 ? 454 : 468;
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * 484, cy + Math.sin(a) * 484);
    ctx.stroke();
  }

  // Subtle crosshair axis lines
  ctx.strokeStyle = 'rgba(220, 227, 234, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 460, cy);
  ctx.lineTo(cx + 460, cy);
  ctx.moveTo(cx, cy - 460);
  ctx.lineTo(cx, cy + 460);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);
  const grad = ctx.createRadialGradient(256, 128, 30, 256, 128, 220);
  grad.addColorStop(0, 'rgba(6, 9, 13, 0.82)');
  grad.addColorStop(0.55, 'rgba(8, 12, 17, 0.48)');
  grad.addColorStop(1, 'rgba(8, 12, 17, 0)');
  ctx.save();
  ctx.scale(1, 0.5);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(256, 256, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return new THREE.CanvasTexture(canvas);
}

function createCoilSpringGeometry(
  radius: number,
  height: number,
  turns: number,
  tubeRadius: number,
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const segments = turns * 18;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, t * height, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segments, tubeRadius, 8, false);
}

export function buildVehicleModel(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): VehicleModelRig {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];

  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Procedural textures
  const brushedTex = track(createBrushedMetalTexture(maxAnisotropy));
  const rotorTex = track(createBrakeRotorTexture(maxAnisotropy));
  const platformTex = track(createPlatformTexture(maxAnisotropy));
  const shadowTex = track(createContactShadowTexture());

  // Core shared PBR materials
  const bodyPaintMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x3b444f,
      metalness: 0.72,
      roughness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      transparent: true,
      opacity: 1,
    }),
  );

  const hoodPaintMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x414b57,
      metalness: 0.74,
      roughness: 0.26,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 1,
    }),
  );

  const trimDarkMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1f26,
      metalness: 0.22,
      roughness: 0.68,
      transparent: true,
      opacity: 1,
    }),
  );

  const glassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x18232f,
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.42,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.78,
      ior: 1.52,
      depthWrite: false,
    }),
  );

  const headlightMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf4f7fb,
      emissive: 0xdfe9f5,
      emissiveIntensity: 1.25,
      roughness: 0.15,
      metalness: 0.1,
    }),
  );

  const taillightMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xc92a2a,
      emissive: 0xe03131,
      emissiveIntensity: 1.15,
      roughness: 0.22,
      metalness: 0.12,
    }),
  );

  // Subsystem highlightable materials
  const highlightMaterials: VehicleModelRig['highlightMaterials'] = {
    chassis: [],
    brakes: [],
    engine: [],
    wheels: [],
  };

  const makeSubsystemMat = (
    system: VehicleSystemId,
    params: THREE.MeshStandardMaterialParameters,
  ): THREE.MeshStandardMaterial => {
    const mat = track(new THREE.MeshStandardMaterial(params));
    highlightMaterials[system].push({
      material: mat,
      baseEmissive: mat.emissive.clone(),
      baseIntensity: mat.emissiveIntensity,
    });
    return mat;
  };

  const chassisSteelMat = makeSubsystemMat('chassis', {
    color: 0x525c68,
    metalness: 0.78,
    roughness: 0.36,
  });
  const chassisCoilMat = makeSubsystemMat('chassis', {
    color: 0xd9821f,
    metalness: 0.45,
    roughness: 0.38,
  });
  const exhaustMat = makeSubsystemMat('chassis', {
    color: 0x9aa3ad,
    metalness: 0.88,
    roughness: 0.26,
    map: brushedTex,
  });

  const rotorMat = makeSubsystemMat('brakes', {
    color: 0xadb5bd,
    metalness: 0.86,
    roughness: 0.24,
    map: rotorTex,
  });
  const caliperMat = makeSubsystemMat('brakes', {
    color: 0xf39a28,
    metalness: 0.42,
    roughness: 0.32,
  });
  const brakeHatMat = makeSubsystemMat('brakes', {
    color: 0x2b323b,
    metalness: 0.65,
    roughness: 0.45,
  });

  const engineBlockMat = makeSubsystemMat('engine', {
    color: 0x626c77,
    metalness: 0.74,
    roughness: 0.42,
  });
  const valveCoverMat = makeSubsystemMat('engine', {
    color: 0xcbd3dc,
    metalness: 0.9,
    roughness: 0.2,
    map: brushedTex,
  });
  const intakeMat = makeSubsystemMat('engine', {
    color: 0x232931,
    metalness: 0.28,
    roughness: 0.58,
  });
  const accentCapMat = makeSubsystemMat('engine', {
    color: 0xf39a28,
    metalness: 0.22,
    roughness: 0.4,
  });

  const tireMat = makeSubsystemMat('wheels', {
    color: 0x1b1e23,
    metalness: 0.08,
    roughness: 0.88,
  });
  const rimMat = makeSubsystemMat('wheels', {
    color: 0xcdd5de,
    metalness: 0.92,
    roughness: 0.18,
    map: brushedTex,
  });
  const rimAccentMat = makeSubsystemMat('wheels', {
    color: 0x2d3540,
    metalness: 0.72,
    roughness: 0.32,
  });

  // Track explode animation entries
  const explodeParts: VehicleModelRig['explodeParts'] = [];

  // ── 1. STUDIO PLATFORM (Grounded at y = 0) ─────────────────────────
  const platformGeo = track(new THREE.CylinderGeometry(3.45, 3.65, 0.14, 72));
  const platformEdgeMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1b222b,
      metalness: 0.65,
      roughness: 0.42,
    }),
  );
  const platformTopMat = track(
    new THREE.MeshStandardMaterial({
      map: platformTex,
      metalness: 0.35,
      roughness: 0.48,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const platform = new THREE.Mesh(platformGeo, [
    platformEdgeMat,
    platformTopMat,
    platformEdgeMat,
  ]);
  platform.position.y = -0.07;
  platform.receiveShadow = true;
  root.add(platform);

  // Subtle amber outer trim ring
  const trimRingGeo = track(new THREE.TorusGeometry(3.47, 0.016, 12, 96));
  const trimRingMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf39a28,
      emissive: 0x8a4e0c,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.5,
    }),
  );
  const trimRing = new THREE.Mesh(trimRingGeo, trimRingMat);
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.y = 0.002;
  root.add(trimRing);

  // Radial contact shadow directly under car body
  const shadowPlane = new THREE.Mesh(
    track(new THREE.PlaneGeometry(5.1, 2.5)),
    track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
      }),
    ),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.01;
  root.add(shadowPlane);

  // ── Vehicle Coordinates (X = front/back, Z = left/right, Y = up) ────
  // Front of car points toward +X
  const WHEEL_RADIUS = 0.34;
  const FRONT_AXLE_X = 1.38;
  const REAR_AXLE_X = -1.36;
  const HALF_TRACK_Z = 0.84;

  const wheelPositions = [
    { x: FRONT_AXLE_X, z: HALF_TRACK_Z, side: 1, front: true },
    { x: FRONT_AXLE_X, z: -HALF_TRACK_Z, side: -1, front: true },
    { x: REAR_AXLE_X, z: HALF_TRACK_Z, side: 1, front: false },
    { x: REAR_AXLE_X, z: -HALF_TRACK_Z, side: -1, front: false },
  ];

  // ── 2. CHASSIS & SUSPENSION SUBSYSTEM ──────────────────────────────
  const chassisGroup = new THREE.Group();
  chassisGroup.name = 'system_chassis';
  root.add(chassisGroup);

  // Central floor pan
  const floorPan = new THREE.Mesh(
    track(new THREE.BoxGeometry(3.35, 0.09, 1.38)),
    chassisSteelMat,
  );
  floorPan.position.set(-0.02, 0.25, 0);
  floorPan.castShadow = true;
  floorPan.receiveShadow = true;
  chassisGroup.add(floorPan);

  // Longitudinal steel frame rails
  [-0.56, 0.56].forEach((z) => {
    const rail = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.85, 0.1, 0.11)),
      chassisSteelMat,
    );
    rail.position.set(0.02, 0.28, z);
    rail.castShadow = true;
    chassisGroup.add(rail);
  });

  // Front and rear cross-member subframes
  [FRONT_AXLE_X, REAR_AXLE_X].forEach((x) => {
    const cross = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.28, 0.09, 1.3)),
      chassisSteelMat,
    );
    cross.position.set(x, 0.29, 0);
    cross.castShadow = true;
    chassisGroup.add(cross);

    const swayBar = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.018, 0.018, 1.44, 12)),
      chassisSteelMat,
    );
    swayBar.rotation.x = Math.PI / 2;
    swayBar.position.set(x + (x > 0 ? -0.18 : 0.18), 0.34, 0);
    chassisGroup.add(swayBar);
  });

  // Lower control arms + coilover struts at all 4 corners
  const springGeo = track(createCoilSpringGeometry(0.055, 0.3, 6, 0.011));
  wheelPositions.forEach((wp) => {
    const cornerGroup = new THREE.Group();
    const arm = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.24, 0.036, 0.42)),
      chassisSteelMat,
    );
    arm.position.set(wp.x, 0.26, wp.z * 0.62);
    cornerGroup.add(arm);

    const strut = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.024, 0.024, 0.42, 12)),
      exhaustMat,
    );
    strut.position.set(wp.x, 0.5, wp.z * 0.8);
    strut.rotation.x = wp.side * -0.12;
    cornerGroup.add(strut);

    const spring = new THREE.Mesh(springGeo, chassisCoilMat);
    spring.position.set(wp.x, 0.36, wp.z * 0.8);
    spring.rotation.x = wp.side * -0.12;
    cornerGroup.add(spring);

    chassisGroup.add(cornerGroup);
  });

  // Exhaust line (dual rear tips)
  const exhaustCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.12, 0.24, -0.18),
    new THREE.Vector3(0.4, 0.21, -0.16),
    new THREE.Vector3(-0.6, 0.21, -0.16),
    new THREE.Vector3(-1.35, 0.24, -0.25),
    new THREE.Vector3(-2.14, 0.25, -0.46),
  ]);
  const exhaustPipe = new THREE.Mesh(
    track(new THREE.TubeGeometry(exhaustCurve, 32, 0.032, 10, false)),
    exhaustMat,
  );
  chassisGroup.add(exhaustPipe);

  const muffler = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.075, 0.075, 0.44, 16)),
    exhaustMat,
  );
  muffler.rotation.z = Math.PI / 2;
  muffler.position.set(-1.62, 0.24, -0.42);
  chassisGroup.add(muffler);

  const cat = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.068, 0.068, 0.32, 16)),
    exhaustMat,
  );
  cat.rotation.z = Math.PI / 2;
  cat.position.set(0.35, 0.22, -0.16);
  chassisGroup.add(cat);

  explodeParts.push({
    group: chassisGroup,
    basePos: chassisGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, -0.32, 0),
    system: 'chassis',
  });

  // ── 3. ENGINE & COOLING SUBSYSTEM ──────────────────────────────────
  const engineGroup = new THREE.Group();
  engineGroup.name = 'system_engine';
  root.add(engineGroup);

  const engineBayRoot = new THREE.Group();
  engineBayRoot.position.set(1.22, 0.48, 0);
  engineGroup.add(engineBayRoot);

  // Main engine block
  const block = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.62, 0.34, 0.44)),
    engineBlockMat,
  );
  block.castShadow = true;
  engineBayRoot.add(block);

  // Brushed aluminum valve cover
  const valveCover = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.58, 0.09, 0.34)),
    valveCoverMat,
  );
  valveCover.position.set(0, 0.2, 0);
  valveCover.castShadow = true;
  engineBayRoot.add(valveCover);

  // 4 ribbed coil packs on valve cover
  for (let i = 0; i < 4; i++) {
    const coil = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.09, 0.04, 0.14)),
      intakeMat,
    );
    coil.position.set(-0.2 + i * 0.133, 0.255, 0);
    engineBayRoot.add(coil);
  }

  // Amber oil filler cap
  const oilCap = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.036, 0.036, 0.035, 16)),
    accentCapMat,
  );
  oilCap.position.set(0.2, 0.258, 0.11);
  engineBayRoot.add(oilCap);

  // Intake manifold plenum + 4 curved runners
  const plenum = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 16)),
    intakeMat,
  );
  plenum.rotation.z = Math.PI / 2;
  plenum.position.set(0, 0.14, 0.31);
  engineBayRoot.add(plenum);

  for (let i = 0; i < 4; i++) {
    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2 + i * 0.133, 0.15, 0.31),
      new THREE.Vector3(-0.2 + i * 0.133, 0.22, 0.22),
      new THREE.Vector3(-0.2 + i * 0.133, 0.14, 0.14),
    ]);
    const runner = new THREE.Mesh(
      track(new THREE.TubeGeometry(runnerCurve, 12, 0.022, 8, false)),
      intakeMat,
    );
    engineBayRoot.add(runner);
  }

  // Front radiator & cooling shroud
  const radiator = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.08, 0.38, 0.92)),
    valveCoverMat,
  );
  radiator.position.set(0.62, 0.02, 0);
  engineBayRoot.add(radiator);

  [-0.24, 0.24].forEach((z) => {
    const fan = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.13, 0.018, 8, 20)),
      intakeMat,
    );
    fan.rotation.y = Math.PI / 2;
    fan.position.set(0.56, 0.02, z);
    engineBayRoot.add(fan);
  });

  // Battery pack
  const battery = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.24, 0.2, 0.19)),
    intakeMat,
  );
  battery.position.set(0.15, 0.05, -0.46);
  engineBayRoot.add(battery);

  // Coolant reservoir with amber cap
  const tank = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.16, 0.14, 0.16)),
    track(
      new THREE.MeshStandardMaterial({
        color: 0xe9ecef,
        transparent: true,
        opacity: 0.72,
        roughness: 0.4,
      }),
    ),
  );
  tank.position.set(0.24, 0.11, 0.46);
  engineBayRoot.add(tank);

  const tankCap = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 12)),
    accentCapMat,
  );
  tankCap.position.set(0.24, 0.19, 0.46);
  engineBayRoot.add(tankCap);

  // Belt pulleys
  [0.06, -0.1].forEach((y, idx) => {
    const pulley = new THREE.Mesh(
      track(new THREE.CylinderGeometry(idx === 0 ? 0.055 : 0.07, idx === 0 ? 0.055 : 0.07, 0.04, 18)),
      valveCoverMat,
    );
    pulley.rotation.z = Math.PI / 2;
    pulley.position.set(0.34, y, idx === 0 ? 0.09 : -0.06);
    engineBayRoot.add(pulley);
  });

  explodeParts.push({
    group: engineBayRoot,
    basePos: engineBayRoot.position.clone(),
    explodeOffset: new THREE.Vector3(0.3, 0.62, 0),
    system: 'engine',
  });

  // ── 4. BRAKES SUBSYSTEM ────────────────────────────────────────────
  const brakesGroup = new THREE.Group();
  brakesGroup.name = 'system_brakes';
  root.add(brakesGroup);

  const rotorDiscGeo = track(new THREE.CylinderGeometry(0.19, 0.19, 0.028, 36));
  const hatGeo = track(new THREE.CylinderGeometry(0.095, 0.095, 0.055, 24));
  const caliperGeo = track(new THREE.BoxGeometry(0.11, 0.17, 0.075));

  wheelPositions.forEach((wp) => {
    const unit = new THREE.Group();
    unit.position.set(wp.x, WHEEL_RADIUS, wp.z - wp.side * 0.055);

    const disc = new THREE.Mesh(rotorDiscGeo, rotorMat);
    disc.rotation.x = Math.PI / 2;
    disc.castShadow = true;
    unit.add(disc);

    const hat = new THREE.Mesh(hatGeo, brakeHatMat);
    hat.rotation.x = Math.PI / 2;
    unit.add(hat);

    const caliper = new THREE.Mesh(caliperGeo, caliperMat);
    caliper.position.set(wp.front ? -0.13 : 0.13, 0.07, wp.side * 0.015);
    caliper.rotation.z = wp.front ? -0.45 : 0.45;
    caliper.castShadow = true;
    unit.add(caliper);

    brakesGroup.add(unit);
    explodeParts.push({
      group: unit,
      basePos: unit.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0, wp.side * 0.42),
      system: 'brakes',
    });
  });

  // ── 5. WHEELS & TIRES SUBSYSTEM ────────────────────────────────────
  const wheelsGroup = new THREE.Group();
  wheelsGroup.name = 'system_wheels';
  root.add(wheelsGroup);

  // Sculpted LatheGeometry tire profile (centered on Z axle after rotation)
  const tirePoints = [
    new THREE.Vector2(0.24, -0.125),
    new THREE.Vector2(0.325, -0.12),
    new THREE.Vector2(WHEEL_RADIUS, -0.09),
    new THREE.Vector2(WHEEL_RADIUS, 0.09),
    new THREE.Vector2(0.325, 0.12),
    new THREE.Vector2(0.24, 0.125),
    new THREE.Vector2(0.22, 0.08),
    new THREE.Vector2(0.22, -0.08),
    new THREE.Vector2(0.24, -0.125),
  ];
  const tireGeo = track(new THREE.LatheGeometry(tirePoints, 42));
  const barrelGeo = track(new THREE.CylinderGeometry(0.242, 0.242, 0.2, 32, 1, true));
  const hubGeo = track(new THREE.CylinderGeometry(0.068, 0.074, 0.08, 20));
  const spokeGeo = track(new THREE.BoxGeometry(0.028, 0.21, 0.022));

  wheelPositions.forEach((wp) => {
    const wheelUnit = new THREE.Group();
    wheelUnit.position.set(wp.x, WHEEL_RADIUS, wp.z);

    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.castShadow = true;
    tire.receiveShadow = true;
    wheelUnit.add(tire);

    const barrel = new THREE.Mesh(barrelGeo, rimAccentMat);
    barrel.rotation.x = Math.PI / 2;
    wheelUnit.add(barrel);

    // Outer metallic rim lip
    const lip = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.238, 0.012, 12, 36)),
      rimMat,
    );
    lip.position.z = wp.side * 0.095;
    wheelUnit.add(lip);

    // Center hub + amber bolt cap
    const hub = new THREE.Mesh(hubGeo, rimAccentMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = wp.side * 0.062;
    wheelUnit.add(hub);

    const cap = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.026, 0.026, 0.018, 16)),
      caliperMat,
    );
    cap.rotation.x = Math.PI / 2;
    cap.position.z = wp.side * 0.105;
    wheelUnit.add(cap);

    // 5 twin-spoke alloy blades
    for (let s = 0; s < 5; s++) {
      const baseAngle = (s / 5) * Math.PI * 2;
      [-0.085, 0.085].forEach((spread) => {
        const spoke = new THREE.Mesh(spokeGeo, rimMat);
        const angle = baseAngle + spread;
        spoke.position.set(
          Math.cos(angle) * 0.135,
          Math.sin(angle) * 0.135,
          wp.side * 0.082,
        );
        spoke.rotation.z = angle + Math.PI / 2;
        wheelUnit.add(spoke);
      });
    }

    wheelsGroup.add(wheelUnit);
    explodeParts.push({
      group: wheelUnit,
      basePos: wheelUnit.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0, wp.side * 0.72),
      system: 'wheels',
    });
  });

  // ── 6. SCULPTED SEDAN BODY SHELL (ExtrudeGeometry with bevels) ─────
  const bodyShellGroup = new THREE.Group();
  bodyShellGroup.name = 'body_shell';
  root.add(bodyShellGroup);

  const carShape = new THREE.Shape();
  // Side profile (X = length, Y = height), rear at -2.22, front at +2.22
  carShape.moveTo(-2.16, 0.34);
  carShape.lineTo(-2.22, 0.66);
  carShape.lineTo(-2.06, 0.92); // Rear trunk lip
  carShape.lineTo(-1.42, 0.96); // Trunk deck
  carShape.lineTo(-0.84, 1.38); // Rear windshield slope
  carShape.lineTo(0.28, 1.42); // Roofline
  carShape.lineTo(0.95, 0.95); // Windshield slope
  carShape.lineTo(1.98, 0.8); // Hood line
  carShape.lineTo(2.22, 0.64); // Nose upper
  carShape.lineTo(2.22, 0.32); // Front splitter
  carShape.lineTo(1.78, 0.31);
  // Front wheel arch cutout
  carShape.absarc(FRONT_AXLE_X, WHEEL_RADIUS, 0.4, -0.05, Math.PI + 0.05, false);
  carShape.lineTo(-0.96, 0.31);
  // Rear wheel arch cutout
  carShape.absarc(REAR_AXLE_X, WHEEL_RADIUS, 0.4, -0.05, Math.PI + 0.05, false);
  carShape.lineTo(-2.16, 0.34);

  const bodyExtrudeGeo = track(
    new THREE.ExtrudeGeometry(carShape, {
      depth: 1.56,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.055,
      bevelSegments: 4,
      curveSegments: 24,
    }),
  );
  bodyExtrudeGeo.translate(0, 0, -0.78);

  const mainBody = new THREE.Mesh(bodyExtrudeGeo, bodyPaintMat);
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  bodyShellGroup.add(mainBody);

  // Dark side rocker skirts & lower bumpers
  const frontSplitter = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.18, 0.05, 1.66)),
    trimDarkMat,
  );
  frontSplitter.position.set(2.2, 0.28, 0);
  bodyShellGroup.add(frontSplitter);

  const rearDiffuser = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.22, 0.11, 1.56)),
    trimDarkMat,
  );
  rearDiffuser.position.set(-2.16, 0.32, 0);
  bodyShellGroup.add(rearDiffuser);

  [-0.89, 0.89].forEach((z) => {
    const skirt = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.9, 0.07, 0.08)),
      trimDarkMat,
    );
    skirt.position.set(0.01, 0.3, z);
    bodyShellGroup.add(skirt);
  });

  // Side glass band (left & right recessed windows)
  const winShape = new THREE.Shape();
  winShape.moveTo(-1.2, 0.99);
  winShape.lineTo(-0.74, 1.33);
  winShape.lineTo(0.22, 1.36);
  winShape.lineTo(0.84, 0.99);
  winShape.closePath();

  const winGeo = track(new THREE.ShapeGeometry(winShape));
  [-0.865, 0.865].forEach((z) => {
    const sideGlass = new THREE.Mesh(winGeo, glassMat);
    sideGlass.position.set(0, 0, z);
    if (z < 0) sideGlass.rotation.y = Math.PI;
    sideGlass.renderOrder = 2;
    bodyShellGroup.add(sideGlass);
  });

  // Front windshield & rear window
  const frontWindshield = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.86, 1.44)),
    glassMat,
  );
  frontWindshield.position.set(0.64, 1.19, 0);
  frontWindshield.rotation.set(0, Math.PI / 2, 0);
  frontWindshield.rotation.order = 'YXZ';
  frontWindshield.rotation.x = -0.96;
  frontWindshield.renderOrder = 2;
  bodyShellGroup.add(frontWindshield);

  const rearWindow = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.76, 1.38)),
    glassMat,
  );
  rearWindow.position.set(-1.14, 1.17, 0);
  rearWindow.rotation.order = 'YXZ';
  rearWindow.rotation.y = -Math.PI / 2;
  rearWindow.rotation.x = -0.88;
  rearWindow.renderOrder = 2;
  bodyShellGroup.add(rearWindow);

  // Side wing mirrors
  [-0.96, 0.96].forEach((z) => {
    const mirror = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.18, 0.1, 0.16)),
      bodyPaintMat,
    );
    mirror.position.set(0.66, 0.97, z);
    bodyShellGroup.add(mirror);
  });

  // Neutral horizontal grille
  const grille = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.08, 0.2, 0.88)),
    trimDarkMat,
  );
  grille.position.set(2.23, 0.52, 0);
  bodyShellGroup.add(grille);

  // Headlights (crisp neutral LED blades)
  [-0.58, 0.58].forEach((z) => {
    const hl = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.08, 0.08, 0.34)),
      headlightMat,
    );
    hl.position.set(2.21, 0.65, z);
    bodyShellGroup.add(hl);
  });

  // Rear taillight bar
  const tailBar = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.06, 0.075, 1.44)),
    taillightMat,
  );
  tailBar.position.set(-2.21, 0.72, 0);
  bodyShellGroup.add(tailBar);

  // Separate animated hood panel (lifts during engine view / explode)
  const hoodGroup = new THREE.Group();
  hoodGroup.position.set(0.95, 0.94, 0);
  const hoodPanel = new THREE.Mesh(
    track(new THREE.BoxGeometry(1.02, 0.032, 1.38)),
    hoodPaintMat,
  );
  hoodPanel.position.set(0.49, -0.055, 0);
  hoodPanel.rotation.z = -0.14;
  hoodPanel.castShadow = true;
  hoodGroup.add(hoodPanel);
  bodyShellGroup.add(hoodGroup);

  explodeParts.push({
    group: bodyShellGroup,
    basePos: bodyShellGroup.position.clone(),
    explodeOffset: new THREE.Vector3(0, 0.28, 0),
    system: 'body',
  });

  return {
    root,
    bodyShellGroup,
    bodyPaintMaterials: [bodyPaintMat, hoodPaintMat],
    glassMaterials: [glassMat],
    hoodGroup,
    systemGroups: {
      chassis: chassisGroup,
      brakes: brakesGroup,
      engine: engineGroup,
      wheels: wheelsGroup,
    },
    explodeParts,
    highlightMaterials,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
