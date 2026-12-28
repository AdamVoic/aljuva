import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Expand, Layers, Minimize2, RotateCcw } from 'lucide-react';
import {
  GENERATED_IMAGES,
  VEHICLE_SYSTEMS,
  type VehicleSystemId,
} from '../data/businessData';

const VehicleCanvas = lazy(() => import('./vehicle3d/VehicleCanvas'));

interface VehicleSceneProps {
  selectedSystem: VehicleSystemId | null;
  onSelectSystem: (system: VehicleSystemId | null) => void;
  onOpenInquiry: (serviceId: string) => void;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

const SYSTEM_ORDER: VehicleSystemId[] = ['chassis', 'brakes', 'engine', 'wheels'];

export function VehicleScene({
  selectedSystem,
  onSelectSystem,
  onOpenInquiry,
}: VehicleSceneProps) {
  const [exploded, setExploded] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglSupported, setWebglSupported] = useState<boolean>(() => canUseWebGL());
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activeInfo = selectedSystem ? VEHICLE_SYSTEMS[selectedSystem] : null;

  const fallbackImage =
    selectedSystem === 'engine'
      ? GENERATED_IMAGES.serviceEngine
      : selectedSystem === 'brakes' || selectedSystem === 'wheels'
        ? GENERATED_IMAGES.serviceBrakes
        : GENERATED_IMAGES.heroWorkshop;

  const staticFallback = (
    <div className="relative w-full h-full bg-[#151A20] flex items-center justify-center overflow-hidden">
      <img
        src={fallbackImage}
        alt={activeInfo ? activeInfo.label : 'Automobilio mazgų iliustracija'}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#151A20] via-[#151A20]/30 to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 text-sm text-[#DCE3EA]">
        Šiame įrenginyje 3D vaizdas nepalaikomas — rodoma statinė iliustracija. Galite
        pasirinkti sistemą žemiau ir sužinoti apie jos priežiūrą.
      </div>
    </div>
  );

  return (
    <section
      id="diagnostika-3d"
      className="bg-[#151A20] text-white py-20 lg:py-24 border-y border-[#2C3540]"
      aria-labelledby="vehicle-3d-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono-tech uppercase tracking-[0.14em] text-[#F39A28] mb-3">
              Interaktyvus modelis
            </p>
            <h2
              id="vehicle-3d-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Susipažinkite su pagrindiniais automobilio mazgais
            </h2>
            <p className="mt-3 text-base text-[#DCE3EA]/80 leading-relaxed">
              Pasukite modelį pele arba pirštu, pasirinkite sistemą ir išskleiskite ją
              detalesnei apžiūrai. Tai edukacinė vizualizacija — ji nediagnozuoja automobilio
              būklės.
            </p>
          </div>
          <div className="text-xs text-[#DCE3EA]/65 font-mono-tech">
            Tempkite: sukti &nbsp;·&nbsp; Ratukas: priartinti
          </div>
        </div>

        {/* 3D Viewport Frame — clean, unobstructed center */}
        <div className="border border-[#2C3540] rounded-xl overflow-hidden bg-[#151A20]">
          <div className="relative h-[360px] sm:h-[460px] lg:h-[520px] w-full bg-[#151A20]">
            {webglSupported ? (
              <SceneErrorBoundary fallback={staticFallback}>
                <Suspense
                  fallback={
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#151A20] text-[#DCE3EA]/80 gap-3">
                      <Layers className="w-6 h-6 text-[#F39A28]" aria-hidden="true" />
                      <span className="text-sm">Įkeliamas interaktyvus 3D modelis...</span>
                    </div>
                  }
                >
                  <VehicleCanvas
                    selectedSystem={selectedSystem}
                    exploded={exploded}
                    resetSignal={resetSignal}
                    reducedMotion={reducedMotion}
                    onWebGLFailure={() => setWebglSupported(false)}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              staticFallback
            )}
          </div>

          {/* Unified bottom control dock outside WebGL surface (no backdrop-blur over WebGL) */}
          <div className="bg-[#1B2129] border-t border-[#2C3540] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Pasirinkite automobilio sistemą"
            >
              <button
                type="button"
                onClick={() => onSelectSystem(null)}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSystem === null
                    ? 'bg-[#F39A28] text-[#151A20]'
                    : 'bg-[#151A20] text-[#DCE3EA] border border-[#2C3540] hover:border-[#DCE3EA]/40'
                }`}
              >
                Bendras vaizdas
              </button>
              {SYSTEM_ORDER.map((id) => {
                const sys = VEHICLE_SYSTEMS[id];
                const active = selectedSystem === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectSystem(id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#F39A28] text-[#151A20]'
                        : 'bg-[#151A20] text-[#DCE3EA] border border-[#2C3540] hover:border-[#DCE3EA]/40'
                    }`}
                  >
                    {sys.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-white text-[#151A20] hover:bg-[#DCE3EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {exploded ? (
                  <>
                    <Minimize2 className="w-4 h-4" aria-hidden="true" />
                    <span>Surinkti</span>
                  </>
                ) : (
                  <>
                    <Expand className="w-4 h-4" aria-hidden="true" />
                    <span>Išskleisti</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectSystem(null);
                  setExploded(false);
                  setResetSignal((s) => s + 1);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-md bg-[#151A20] text-[#DCE3EA] border border-[#2C3540] hover:border-[#DCE3EA]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Atkurti pradinį vaizdą"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Atkurti vaizdą</span>
              </button>
            </div>
          </div>

          {/* Info strip for selected system */}
          <div className="bg-[#151A20] border-t border-[#2C3540] p-5 sm:p-6">
            {activeInfo ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <p className="text-xs font-mono-tech text-[#F39A28] mb-1.5">
                    Pasirinktas mazgas
                  </p>
                  <h3 className="text-2xl font-bold text-white">{activeInfo.label}</h3>
                  <p className="mt-2 text-sm text-[#DCE3EA]/80 leading-relaxed">
                    {activeInfo.purpose}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-xs font-mono-tech text-[#DCE3EA]/65 mb-2">
                    Dažniausiai tikrinami elementai
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#DCE3EA]/90">
                    {activeInfo.checkPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-[#F39A28] mt-1 leading-none" aria-hidden="true">
                          —
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(activeInfo.relatedServiceId)}
                    className="w-full lg:w-auto px-5 py-2.5 text-sm font-semibold rounded-md bg-[#F39A28] text-[#151A20] hover:bg-[#DE8719] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Teirautis dėl patikros
                  </button>
                  <p className="text-xs text-[#DCE3EA]/55 lg:text-right">
                    Edukacinė vizualizacija — automobilio būklės nediagnozuoja.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#DCE3EA]/80">
                  Pasirinkite „Važiuoklė“, „Stabdžiai“, „Variklis“ arba „Ratai“, kad
                  paryškintumėte ir išskleistumėte atitinkamą automobilio mazgą.
                </p>
                <span className="text-xs text-[#DCE3EA]/55 whitespace-nowrap">
                  Edukacinė vizualizacija · Be automatinės diagnostikos
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
