import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import type { VehicleSystemId } from '../../data/businessData';
import { buildVehicleModel } from './buildVehicleModel';

export interface VehicleCanvasProps {
  selectedSystem: VehicleSystemId | null;
  exploded: boolean;
  resetSignal: number;
  reducedMotion: boolean;
  onWebGLFailure: () => void;
}

const DEFAULT_CAM_POS = new THREE.Vector3(4.5, 2.35, 4.9);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.65, 0);

const SYSTEM_CAM_PRESETS: Record<
  VehicleSystemId,
  { pos: THREE.Vector3; target: THREE.Vector3 }
> = {
  chassis: {
    pos: new THREE.Vector3(3.6, 1.35, 4.5),
    target: new THREE.Vector3(0, 0.35, 0),
  },
  brakes: {
    pos: new THREE.Vector3(2.45, 0.85, 2.45),
    target: new THREE.Vector3(1.38, 0.34, 0.82),
  },
  engine: {
    pos: new THREE.Vector3(3.1, 2.25, 2.35),
    target: new THREE.Vector3(1.2, 0.68, 0),
  },
  wheels: {
    pos: new THREE.Vector3(3.35, 1.05, 3.35),
    target: new THREE.Vector3(1.1, 0.38, 0.78),
  },
};

// Pre-allocated scratch helpers (zero GC inside frame loop)
const _amberColor = new THREE.Color(0xf39a28);
const _targetCam = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function VehicleCanvas({
  selectedSystem,
  exploded,
  resetSignal,
  reducedMotion,
  onWebGLFailure,
}: VehicleCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    selectedSystem,
    exploded,
    reducedMotion,
  });
  const controlsApiRef = useRef<{
    triggerCameraPreset: (pos: THREE.Vector3, target: THREE.Vector3) => void;
    requestRender: () => void;
  } | null>(null);
  const onFailureRef = useRef(onWebGLFailure);

  useEffect(() => {
    onFailureRef.current = onWebGLFailure;
  }, [onWebGLFailure]);

  // Keep latest props in refs without recreating the WebGL canvas
  useEffect(() => {
    stateRef.current = { selectedSystem, exploded, reducedMotion };
    const api = controlsApiRef.current;
    if (!api) return;
    if (selectedSystem) {
      const preset = SYSTEM_CAM_PRESETS[selectedSystem];
      api.triggerCameraPreset(preset.pos, preset.target);
    } else {
      api.triggerCameraPreset(DEFAULT_CAM_POS, DEFAULT_TARGET);
    }
    api.requestRender();
  }, [selectedSystem, exploded, reducedMotion]);

  useEffect(() => {
    if (resetSignal === 0) return;
    const api = controlsApiRef.current;
    if (!api) return;
    api.triggerCameraPreset(DEFAULT_CAM_POS, DEFAULT_TARGET);
    api.requestRender();
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      onFailureRef.current();
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const maxDpr = isSoftwareGl ? 1 : isMobile ? 1.5 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(maxDpr);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 420);

    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interaktyvus 3D automobilio modelis apžiūrai',
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x151a20);
    scene.fog = new THREE.FogExp2(0x151a20, 0.055);

    const aspect = (container.clientWidth || 640) / Math.max(container.clientHeight || 420, 1);
    const camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 60);
    camera.position.copy(DEFAULT_CAM_POS);

    // Mandatory studio reflections via RoomEnvironment on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Three-point warm/cool studio lighting
    const hemi = new THREE.HemisphereLight(0xdce3ea, 0x1c2128, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(5.5, 7.5, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc2d4eb, 1.15);
    rimLight.position.set(-5.5, 4.2, -5.2);
    scene.add(rimLight);

    // Optional studio overhead softbox for GPU users (skipped on software WebGL)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topStrip = new THREE.RectAreaLight(0xffffff, 2.2, 5.2, 1.2);
      topStrip.position.set(0, 4.6, 0);
      topStrip.lookAt(0, 0.5, 0);
      scene.add(topStrip);
    }

    // Build procedural neutral sedan
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const rig = buildVehicleModel(isSoftwareGl, maxAnisotropy);
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // OrbitControls with bounded rotation and zoom
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 9.5;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    let camTransitionActive = false;
    _targetCam.copy(DEFAULT_CAM_POS);
    _targetLook.copy(DEFAULT_TARGET);

    controls.addEventListener('start', () => {
      camTransitionActive = false;
    });

    let frameId = 0;
    let disposed = false;
    let isVisible = true;
    let renderBusy = false;
    let renderDirty = false;
    let contextLost = false;
    let lastTime = performance.now();

    // Animated scalar state
    const animState = {
      explodeProgress: {
        chassis: 0,
        brakes: 0,
        engine: 0,
        wheels: 0,
        body: 0,
      },
      bodyOpacity: 1,
      hoodAngle: 0,
    };

    function afterDraw(cb: () => void) {
      if (disposed || contextLost) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || contextLost) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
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

    function stepSimulation(dt: number): boolean {
      const { selectedSystem: activeSys, exploded: isExploded, reducedMotion: rm } =
        stateRef.current;
      const damp = rm ? 1 : 1 - Math.exp(-7.5 * dt);
      let stillAnimating = false;

      // Explode offset logic per subsystem
      const targetExplode: Record<VehicleSystemId | 'body', number> = {
        chassis: isExploded && (activeSys === 'chassis' || activeSys === null) ? 1 : 0,
        brakes: isExploded && (activeSys === 'brakes' || activeSys === null) ? 1 : 0,
        engine: isExploded && (activeSys === 'engine' || activeSys === null) ? 1 : 0,
        wheels:
          isExploded &&
          (activeSys === 'wheels' || activeSys === 'brakes' || activeSys === null)
            ? activeSys === 'brakes'
              ? 1.15
              : 1
            : 0,
        body: isExploded && activeSys !== null && activeSys !== 'wheels' ? 0.8 : 0,
      };

      (Object.keys(targetExplode) as (VehicleSystemId | 'body')[]).forEach((k) => {
        const cur = animState.explodeProgress[k];
        const next = THREE.MathUtils.lerp(cur, targetExplode[k], damp);
        animState.explodeProgress[k] = Math.abs(next - targetExplode[k]) < 0.002 ? targetExplode[k] : next;
        if (animState.explodeProgress[k] !== targetExplode[k]) stillAnimating = true;
      });

      rig.explodeParts.forEach((part) => {
        const t = animState.explodeProgress[part.system];
        part.group.position.set(
          part.basePos.x + part.explodeOffset.x * t,
          part.basePos.y + part.explodeOffset.y * t,
          part.basePos.z + part.explodeOffset.z * t,
        );
      });

      // Body shell translucency for internal subsystems
      const targetBodyOpacity =
        activeSys === 'engine' || activeSys === 'chassis' || activeSys === 'brakes'
          ? 0.24
          : 1;
      animState.bodyOpacity = THREE.MathUtils.lerp(
        animState.bodyOpacity,
        targetBodyOpacity,
        damp,
      );
      if (Math.abs(animState.bodyOpacity - targetBodyOpacity) < 0.005) {
        animState.bodyOpacity = targetBodyOpacity;
      } else {
        stillAnimating = true;
      }

      rig.bodyPaintMaterials.forEach((m) => {
        m.opacity = animState.bodyOpacity;
        m.depthWrite = animState.bodyOpacity > 0.7;
      });
      rig.glassMaterials.forEach((m) => {
        const glassFactor = animState.bodyOpacity < 0.5 ? 0.16 : isSoftwareGl ? 0.52 : 0.78;
        m.opacity = glassFactor;
      });

      // Hood lifts during engine focus
      const targetHoodAngle = activeSys === 'engine' ? 0.62 : 0;
      animState.hoodAngle = THREE.MathUtils.lerp(animState.hoodAngle, targetHoodAngle, damp);
      if (Math.abs(animState.hoodAngle - targetHoodAngle) < 0.003) {
        animState.hoodAngle = targetHoodAngle;
      } else {
        stillAnimating = true;
      }
      rig.hoodGroup.rotation.z = animState.hoodAngle;

      // Subsystem emissive highlights
      (Object.keys(rig.highlightMaterials) as VehicleSystemId[]).forEach((sysKey) => {
        const isSelected = activeSys === sysKey;
        rig.highlightMaterials[sysKey].forEach((entry) => {
          if (isSelected) {
            entry.material.emissive.copy(_amberColor);
            entry.material.emissiveIntensity = 0.28;
          } else {
            entry.material.emissive.copy(entry.baseEmissive);
            entry.material.emissiveIntensity = entry.baseIntensity;
          }
        });
      });

      // Scripted camera preset glide (cancels on user interaction or arrival)
      if (camTransitionActive) {
        const camDamp = rm ? 1 : 1 - Math.exp(-5.5 * dt);
        camera.position.lerp(_targetCam, camDamp);
        controls.target.lerp(_targetLook, camDamp);
        if (
          camera.position.distanceTo(_targetCam) < 0.015 &&
          controls.target.distanceTo(_targetLook) < 0.015
        ) {
          camera.position.copy(_targetCam);
          controls.target.copy(_targetLook);
          camTransitionActive = false;
        } else {
          stillAnimating = true;
        }
      }

      return stillAnimating;
    }

    function requestRender() {
      if (disposed || contextLost || !isVisible) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed || contextLost || !isVisible) {
          renderBusy = false;
          return;
        }
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.06);
        lastTime = now;

        const animating = stepSimulation(dt);
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || animating) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('change', () => {
      if (!renderBusy) requestRender();
    });

    controlsApiRef.current = {
      triggerCameraPreset: (pos: THREE.Vector3, target: THREE.Vector3) => {
        _targetCam.copy(pos);
        _targetLook.copy(target);
        camTransitionActive = true;
      },
      requestRender,
    };

    // Context loss & restoration handling
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      contextLost = false;
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // ResizeObserver for crisp layout integrity
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height);
      requestRender();
    });
    resizeObserver.observe(container);

    // Pause rendering when scrolled offscreen
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        isVisible = visible;
        if (visible) {
          lastTime = performance.now();
          requestRender();
        } else {
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
          renderBusy = false;
        }
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    // Initial render with current state
    if (stateRef.current.selectedSystem) {
      const preset = SYSTEM_CAM_PRESETS[stateRef.current.selectedSystem];
      camera.position.copy(preset.pos);
      controls.target.copy(preset.target);
    }
    stepSimulation(0.016);
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      rig.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      controlsApiRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full touch-none select-none cursor-grab active:cursor-grabbing" />;
}
