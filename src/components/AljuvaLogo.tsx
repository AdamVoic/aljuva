interface AljuvaLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Demonstracinis ALJUVA geometrinis SVG logotipas.
 * Prieš viešinimą gali būti pakeistas tikruoju įmonės logotipu.
 */
export function AljuvaLogo({
  variant = 'light',
  showWordmark = true,
  className = '',
}: AljuvaLogoProps) {
  const isLightText = variant === 'light';
  const mainFill = isLightText ? '#FFFFFF' : '#151A20';
  const innerCut = isLightText ? '#151A20' : '#FFFFFF';
  const ringStroke = isLightText ? 'rgba(220,227,234,0.34)' : 'rgba(21,26,32,0.22)';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={isLightText ? '#1E252E' : '#F2F5F8'}
          stroke={ringStroke}
          strokeWidth="1"
        />
        <circle cx="20" cy="20" r="13.5" stroke={ringStroke} strokeWidth="1.25" />
        <path
          d="M20 7.5L30 30.5H25.4L23.2 25.2H16.8L14.6 30.5H10L20 7.5Z"
          fill={mainFill}
        />
        <path d="M18.1 21.6H21.9L20 16.5L18.1 21.6Z" fill={innerCut} />
        <path
          d="M7.5 28.2H13.2M26.8 28.2H32.5"
          stroke="#F39A28"
          strokeWidth="2"
          strokeLinecap="square"
        />
        <rect x="16.5" y="23.3" width="7" height="2" fill="#F39A28" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-lg font-bold tracking-[0.06em] ${
            isLightText ? 'text-white' : 'text-[#151A20]'
          }`}
        >
          ALJUVA
        </span>
      )}
    </span>
  );
}
