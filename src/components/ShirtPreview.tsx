import type { ShirtPreviewStyle } from '../types/store';

interface ShirtPreviewProps {
  style?: ShirtPreviewStyle;
  label?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Vista previa técnica de camisa en tonos negro y azul claro
 * mientras el artista envía las fotografías reales de las prendas.
 */
export function ShirtPreview({
  style = 'front-emblem',
  label = 'PERREO SEASON',
  className = '',
  compact = false,
}: ShirtPreviewProps) {
  const isBlueWash = style === 'blue-wash';
  const bodyFill = isBlueWash ? '#0C1D2E' : '#060B12';
  const strokeColor = isBlueWash ? '#7ED8F7' : '#2C435C';
  const accentColor = '#56CCF2';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center bg-[#070D15] ep-scanlines ${className}`}
    >
      {/* Subtle light-blue ambient glow matching the EP cover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isBlueWash
            ? 'radial-gradient(circle at 50% 45%, rgba(86, 204, 242, 0.24) 0%, rgba(2, 5, 8, 0) 68%)'
            : 'radial-gradient(circle at 50% 42%, rgba(86, 204, 242, 0.14) 0%, rgba(2, 5, 8, 0) 65%)',
        }}
      />

      <svg
        viewBox="0 0 280 240"
        className={`relative z-10 ${compact ? 'w-[86%] h-[86%]' : 'w-[82%] h-[82%]'} drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]`}
        role="img"
        aria-label={`Silueta de camisa ${label}`}
      >
        {/* Oversized / Boxy T-shirt silhouette */}
        <path
          d={
            style === 'chest-wordmark'
              ? 'M98 32 Q140 50 182 32 L212 42 L252 88 L218 112 L198 92 L198 198 L82 198 L82 92 L62 112 L28 88 L68 42 Z'
              : 'M96 30 Q140 48 184 30 L216 42 L256 96 L218 122 L196 98 L196 208 L84 208 L84 98 L62 122 L24 96 L64 42 Z'
          }
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Collar rib */}
        <path
          d={
            style === 'back-concept'
              ? 'M96 30 Q140 38 184 30'
              : 'M96 30 Q140 58 184 30'
          }
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d={
            style === 'back-concept'
              ? 'M100 35 Q140 43 180 35'
              : 'M101 34 Q140 65 179 34'
          }
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Sleeve & hem stitching */}
        <line
          x1="84"
          y1="196"
          x2="196"
          y2="196"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeDasharray="3 3"
          strokeOpacity="0.65"
        />

        {/* Concept graphic placements */}
        {style === 'front-emblem' && (
          <g>
            <rect
              x="108"
              y="82"
              width="64"
              height="68"
              rx="2"
              fill="#0A1726"
              stroke={accentColor}
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <line x1="116" y1="100" x2="164" y2="100" stroke={accentColor} strokeWidth="2.5" strokeOpacity="0.85" />
            <line x1="122" y1="108" x2="158" y2="108" stroke="#F0F6FC" strokeWidth="1.5" strokeOpacity="0.6" />
            <text
              x="140"
              y="134"
              textAnchor="middle"
              fill="#F0F6FC"
              fontSize="12"
              fontWeight="600"
              letterSpacing="2.4"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              PS
            </text>
          </g>
        )}

        {style === 'chest-wordmark' && (
          <g>
            <text
              x="140"
              y="98"
              textAnchor="middle"
              fill="#F0F6FC"
              fontSize="9"
              fontWeight="700"
              letterSpacing="4"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              RONNY C
            </text>
            <line x1="108" y1="106" x2="172" y2="106" stroke={accentColor} strokeWidth="1.5" strokeOpacity="0.85" />
          </g>
        )}

        {style === 'back-concept' && (
          <g>
            <rect
              x="102"
              y="72"
              width="76"
              height="94"
              rx="2"
              fill="none"
              stroke={accentColor}
              strokeWidth="1"
              strokeDasharray="3 2"
              strokeOpacity="0.7"
            />
            <line x1="116" y1="94" x2="164" y2="94" stroke="#F0F6FC" strokeWidth="1.5" strokeOpacity="0.75" />
            <line x1="116" y1="108" x2="154" y2="108" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.75" />
            <line x1="116" y1="120" x2="160" y2="120" stroke="#F0F6FC" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="116" y1="132" x2="148" y2="132" stroke="#F0F6FC" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="116" y1="144" x2="156" y2="144" stroke={accentColor} strokeWidth="1" strokeOpacity="0.55" />
          </g>
        )}

        {style === 'blue-wash' && (
          <g>
            <ellipse
              cx="140"
              cy="108"
              rx="34"
              ry="11"
              fill={accentColor}
              fillOpacity="0.22"
            />
            <line x1="100" y1="108" x2="180" y2="108" stroke="#E0F7FF" strokeWidth="2.2" strokeOpacity="0.9" />
            <line x1="112" y1="102" x2="168" y2="114" stroke={accentColor} strokeWidth="1.2" strokeOpacity="0.7" />
            <text
              x="140"
              y="142"
              textAnchor="middle"
              fill={accentColor}
              fontSize="7.5"
              fontWeight="600"
              letterSpacing="3"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              PERREO SEASON
            </text>
          </g>
        )}
      </svg>

      {!compact && (
        <span className="absolute left-3 top-3 text-[11px] font-medium text-[#8FA6BC] tracking-wide">
          Foto próxima
        </span>
      )}
    </div>
  );
}
