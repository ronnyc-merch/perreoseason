interface CapPreviewProps {
  label?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Vista previa técnica de la gorra Perreo Season en tonos negro y azul claro
 * mientras el artista envía las fotografías reales del producto.
 */
export function CapPreview({
  label = 'PERREO SEASON',
  className = '',
  compact = false,
}: CapPreviewProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center bg-[#070D15] ep-scanlines ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(86, 204, 242, 0.16) 0%, rgba(2, 5, 8, 0) 66%)',
        }}
      />

      <svg
        viewBox="0 0 280 220"
        className={`relative z-10 ${compact ? 'w-[88%] h-[88%]' : 'w-[84%] h-[84%]'} drop-shadow-[0_14px_28px_rgba(0,0,0,0.7)]`}
        role="img"
        aria-label={`Silueta de ${label}`}
      >
        {/* Cap crown */}
        <path
          d="M52 134 C52 72, 92 44, 140 44 C188 44, 224 72, 226 128 L194 140 C160 132, 118 130, 52 134 Z"
          fill="#060B12"
          stroke="#2C435C"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Top button */}
        <ellipse
          cx="140"
          cy="45"
          rx="6"
          ry="3"
          fill="#0C1724"
          stroke="#56CCF2"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Panel seam lines */}
        <path
          d="M140 47 C138 78, 128 106, 118 132"
          fill="none"
          stroke="#2C435C"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <path
          d="M140 47 C148 78, 166 106, 184 134"
          fill="none"
          stroke="#2C435C"
          strokeWidth="1"
          strokeOpacity="0.7"
        />

        {/* Curved brim / visor */}
        <path
          d="M52 134 C38 144, 24 156, 36 164 C66 176, 134 176, 194 140 C156 124, 96 122, 52 134 Z"
          fill="#0A121D"
          stroke="#355270"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M44 154 C80 166, 136 164, 182 140"
          fill="none"
          stroke="#56CCF2"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Front embroidered emblem placeholder */}
        <g>
          <text
            x="108"
            y="102"
            textAnchor="middle"
            fill="#56CCF2"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            PS
          </text>
          <line
            x1="88"
            y1="109"
            x2="128"
            y2="109"
            stroke="#F0F6FC"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
        </g>
      </svg>

      {!compact && (
        <span className="absolute left-3 top-3 text-[11px] font-medium text-[#8FA6BC] tracking-wide">
          Foto próxima
        </span>
      )}
    </div>
  );
}
