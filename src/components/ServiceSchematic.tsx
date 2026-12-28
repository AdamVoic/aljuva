import type { ServiceItem } from '../data/businessData';

interface ServiceSchematicProps {
  type: NonNullable<ServiceItem['schematicKey']>;
}

/**
 * Originalios minimalistinės techninės iliustracijos paslaugų katalogui.
 * Suderintos su Aljuva spalvų sistema (#151A20, #DCE3EA, #F39A28).
 */
export function ServiceSchematic({ type }: ServiceSchematicProps) {
  return (
    <div className="w-full aspect-[16/10] bg-[#151A20] flex items-center justify-center p-6 overflow-hidden">
      <svg
        viewBox="0 0 240 150"
        fill="none"
        className="w-full h-full max-w-[230px]"
        aria-hidden="true"
      >
        {/* Fine technical grid */}
        <path
          d="M0 37.5H240M0 75H240M0 112.5H240M60 0V150M120 0V150M180 0V150"
          stroke="#DCE3EA"
          strokeOpacity="0.06"
          strokeWidth="1"
        />

        {type === 'wheels' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <circle cx="120" cy="75" r="46" stroke="#DCE3EA" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="120" cy="75" r="36" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="120" cy="75" r="11" stroke="#F39A28" strokeWidth="2.2" />
            {[0, 72, 144, 216, 288].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 120 + Math.cos(rad) * 12;
              const y1 = 75 + Math.sin(rad) * 12;
              const x2 = 120 + Math.cos(rad) * 35;
              const y2 = 75 + Math.sin(rad) * 35;
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#DCE3EA" strokeWidth="2.2" />;
            })}
            <path d="M52 126H188" stroke="#F39A28" strokeWidth="1.5" strokeDasharray="4 4" />
          </g>
        )}

        {type === 'ac' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="64" y="34" width="112" height="82" rx="6" stroke="#DCE3EA" strokeOpacity="0.4" strokeWidth="1.5" />
            <line x1="120" y1="36" x2="120" y2="114" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="81" y1="75" x2="159" y2="75" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="92" y1="47" x2="148" y2="103" stroke="#DCE3EA" strokeWidth="1.8" />
            <line x1="148" y1="47" x2="92" y2="103" stroke="#DCE3EA" strokeWidth="1.8" />
            <circle cx="120" cy="75" r="8" fill="#151A20" stroke="#F39A28" strokeWidth="2.2" />
            <path d="M40 58H58M40 75H56M40 92H58" stroke="#F39A28" strokeWidth="1.8" />
            <path d="M182 58H200M184 75H200M182 92H200" stroke="#DCE3EA" strokeOpacity="0.6" strokeWidth="1.8" />
          </g>
        )}

        {type === 'oil' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M120 26C120 26 84 68 84 94C84 114 100 128 120 128C140 128 156 114 156 94C156 68 120 26 120 26Z"
              stroke="#F39A28"
              strokeWidth="2.5"
              fill="#F39A28"
              fillOpacity="0.1"
            />
            <path d="M106 94C106 102 112 109 120 109" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M52 100H72M168 100H188M52 74H68M172 74H188" stroke="#DCE3EA" strokeOpacity="0.45" strokeWidth="1.5" />
          </g>
        )}

        {type === 'chassis' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="44" y="69" width="152" height="12" rx="2" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="64" cy="75" r="22" stroke="#DCE3EA" strokeOpacity="0.45" strokeWidth="2" />
            <circle cx="176" cy="75" r="22" stroke="#DCE3EA" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M64 42L64 58M176 42L176 58" stroke="#F39A28" strokeWidth="2.2" />
            <path d="M56 38H72M168 38H184" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M98 75V106L120 116L142 106V75" stroke="#DCE3EA" strokeOpacity="0.65" strokeWidth="1.8" />
            <circle cx="120" cy="116" r="5" fill="#F39A28" />
          </g>
        )}

        {type === 'brakes' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <circle cx="115" cy="75" r="40" stroke="#DCE3EA" strokeWidth="2" />
            <circle cx="115" cy="75" r="16" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M138 40L164 52V98L138 110" stroke="#F39A28" strokeWidth="3" />
          </g>
        )}

        {type === 'electronics' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="76" y="42" width="88" height="66" rx="4" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M92 75H106L114 58L124 92L134 68L140 75H148" stroke="#F39A28" strokeWidth="2.2" />
            {[54, 68, 82, 96].map((y) => (
              <g key={y} stroke="#DCE3EA" strokeOpacity="0.55" strokeWidth="1.8">
                <line x1="60" y1={y} x2="76" y2={y} />
                <line x1="164" y1={y} x2="180" y2={y} />
              </g>
            ))}
          </g>
        )}

        {type === 'engine' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="68" y="48" width="104" height="58" rx="3" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M84 48V34H156V48" stroke="#F39A28" strokeWidth="2.2" />
          </g>
        )}

        {type === 'transmission' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <circle cx="96" cy="75" r="28" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="96" cy="75" r="10" stroke="#F39A28" strokeWidth="2" />
            <circle cx="152" cy="75" r="20" stroke="#DCE3EA" strokeWidth="2" />
            <circle cx="152" cy="75" r="7" stroke="#F39A28" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={96 + Math.cos(rad) * 28}
                  y1={75 + Math.sin(rad) * 28}
                  x2={96 + Math.cos(rad) * 34}
                  y2={75 + Math.sin(rad) * 34}
                  stroke="#DCE3EA"
                  strokeWidth="2.4"
                />
              );
            })}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={152 + Math.cos(rad) * 20}
                  y1={75 + Math.sin(rad) * 20}
                  x2={152 + Math.cos(rad) * 25}
                  y2={75 + Math.sin(rad) * 25}
                  stroke="#DCE3EA"
                  strokeWidth="2.4"
                />
              );
            })}
          </g>
        )}

        {type === 'cooling' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="64" y="34" width="112" height="82" rx="4" stroke="#FFFFFF" strokeWidth="2.2" />
            {[48, 62, 76, 90, 104].map((y) => (
              <line key={y} x1="76" y1={y} x2="164" y2={y} stroke="#DCE3EA" strokeOpacity="0.55" strokeWidth="1.6" />
            ))}
            <circle cx="120" cy="75" r="24" stroke="#F39A28" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="120" cy="75" r="6" fill="#F39A28" />
            <path d="M44 50H64M176 100H196" stroke="#FFFFFF" strokeWidth="2.5" />
          </g>
        )}

        {type === 'inspection' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="74" y="28" width="92" height="94" rx="5" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="102" y="22" width="36" height="12" rx="2" fill="#151A20" stroke="#F39A28" strokeWidth="2" />
            <path d="M90 58L97 65L110 50" stroke="#F39A28" strokeWidth="2.2" />
            <line x1="120" y1="59" x2="152" y2="59" stroke="#DCE3EA" strokeWidth="2" />
            <path d="M90 82L97 89L110 74" stroke="#F39A28" strokeWidth="2.2" />
            <line x1="120" y1="83" x2="152" y2="83" stroke="#DCE3EA" strokeWidth="2" />
            <circle cx="98" cy="105" r="4" stroke="#DCE3EA" strokeWidth="1.8" />
            <line x1="120" y1="105" x2="146" y2="105" stroke="#DCE3EA" strokeOpacity="0.55" strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
}
