import React from 'react';

export default function BraiseBotMascot({
  size = 120,
  animated = true,
  cropped = false,
  uid = 'main'
}) {
  const viewBox = cropped ? '64 66 192 192' : '18 32 284 275';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      role="img"
      aria-label="Braise & Bot Mascot"
      className="select-none overflow-visible"
    >
      <defs>
        <linearGradient id={`potBodyGrad_${uid}`} x1="20%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E06D44" />
          <stop offset="45%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#963B1B" />
        </linearGradient>

        <linearGradient id={`lidGrad_${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#E5774F" />
          <stop offset="55%" stopColor="#C85A32" />
          <stop offset="100%" stopColor="#9E3F1E" />
        </linearGradient>

        <linearGradient id={`brassGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D184" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#8A6222" />
        </linearGradient>

        <linearGradient id={`woodGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4A778" />
          <stop offset="55%" stopColor="#B6895B" />
          <stop offset="100%" stopColor="#875E38" />
        </linearGradient>

        <linearGradient id={`screenGrad_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A201D" />
          <stop offset="100%" stopColor="#1A1311" />
        </linearGradient>

        <radialGradient id={`ledAmber_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2CC" />
          <stop offset="60%" stopColor="#F4A259" />
          <stop offset="100%" stopColor="#E07A2E" />
        </radialGradient>

        <radialGradient id={`cheekBlush_${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E85D3F" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#E85D3F" stopOpacity="0" />
        </radialGradient>

        <filter id={`ledGlow_${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <pattern
          id={`gingham_${uid}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(15)"
        >
          <rect width="10" height="10" fill="#FAF6F0" />
          <rect width="5" height="10" fill="#6F826A" fillOpacity="0.45" />
          <rect width="10" height="5" fill="#6F826A" fillOpacity="0.45" />
        </pattern>
      </defs>

      {!cropped && (
        <ellipse cx="160" cy="296" rx="78" ry="11" fill="#2C221E" opacity="0.16" />
      )}

      {/* Rising Steam Wisps */}
      <g fill="none" stroke="#C85A32" strokeWidth="4" strokeLinecap="round">
        <path
          className={animated ? 'bot-steam-1' : ''}
          d="M196 86 C 190 70, 208 60, 200 44"
          opacity="0.65"
        />
        <path
          className={animated ? 'bot-steam-2' : ''}
          d="M214 92 C 222 76, 208 64, 218 48"
          strokeWidth="3.2"
          opacity="0.45"
        />
      </g>

      <g className={animated ? 'bot-body-warm' : ''}>
        {!cropped && (
          <g>
            <rect x="122" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="118" y="264" width="20" height="14" rx="6" fill="#2C221E" />
            <rect x="186" y="254" width="12" height="14" rx="4" fill={`url(#brassGrad_${uid})`} />
            <rect x="182" y="264" width="20" height="14" rx="6" fill="#2C221E" />
          </g>
        )}

        {!cropped && (
          <g>
            <path d="M104 246 L124 246 L122 268 L106 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="101" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="114" cy="277" r="4" fill="#6E615A" />

            <path d="M196 246 L216 246 L214 268 L198 268 Z" fill={`url(#brassGrad_${uid})`} />
            <rect x="193" y="266" width="26" height="22" rx="9" fill="#2C221E" />
            <circle cx="206" cy="277" r="4" fill="#6E615A" />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-spoon-stir' : ''}>
            <circle cx="78" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <path d="M74 186 Q 52 194 46 176" fill="none" stroke="#D8CFC2" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
            <circle cx="56" cy="188" r="6" fill={`url(#brassGrad_${uid})`} />

            <g transform="rotate(-14 44 150)">
              <rect x="41" y="118" width="7" height="92" rx="3.5" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="14" ry="22" fill={`url(#woodGrad_${uid})`} />
              <ellipse cx="44.5" cy="104" rx="9" ry="15" fill="#9E7248" opacity="0.45" />
            </g>

            <rect x="37" y="166" width="16" height="16" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="2" />
            <rect x="35" y="168" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="35" y="173" width="10" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
            <rect x="36" y="178" width="9" height="4" rx="2" fill={`url(#brassGrad_${uid})`} />
          </g>
        )}

        {!cropped && (
          <g className={animated ? 'bot-hand-wave' : ''}>
            <circle cx="242" cy="184" r="11" fill={`url(#brassGrad_${uid})`} />
            <path d="M246 184 Q 268 176 274 152" fill="none" stroke="#FAF6F0" strokeWidth="14" strokeLinecap="round" />
            <circle cx="274" cy="152" r="7" fill={`url(#brassGrad_${uid})`} />
            <g transform="translate(274, 140) rotate(16)">
              <rect x="-8" y="-8" width="16" height="15" rx="6" fill="#FAF6F0" stroke="#C99A45" strokeWidth="1.8" />
              <rect x="-8" y="-17" width="3.5" height="10" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-3" y="-19" width="3.5" height="12" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="2" y="-18" width="3.5" height="11" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="6.5" y="-15" width="3.5" height="9" rx="1.7" fill={`url(#brassGrad_${uid})`} />
              <rect x="-13" y="-6" width="7" height="3.5" rx="1.7" fill={`url(#brassGrad_${uid})`} transform="rotate(-25 -10 -4)" />
            </g>
          </g>
        )}

        {/* Pot Side Handles */}
        <path d="M84 126 C 58 124, 58 144, 82 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M84 125 C 61 123, 61 141, 82 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        <path d="M236 126 C 262 124, 262 144, 238 146" fill="none" stroke="#B84B25" strokeWidth="9" strokeLinecap="round" />
        <path d="M236 125 C 259 123, 259 141, 238 143" fill="none" stroke="#E06D44" strokeWidth="4" strokeLinecap="round" />

        {/* Main Dutch Oven Pot Body */}
        <path
          d="M80 118 L240 118 L242 188 C242 234, 212 256, 160 256 C108 256, 78 234, 78 188 Z"
          fill={`url(#potBodyGrad_${uid})`}
        />

        {/* Ceramic Enamel Rim & Highlight */}
        <rect x="76" y="112" width="168" height="10" rx="5" fill="#FAF6F0" stroke="#D6C9B8" strokeWidth="1.5" />
        <path d="M94 132 L94 192 C94 214, 102 228, 114 236" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.22" />

        {/* Simmering Dutch Oven Lid */}
        <g className={animated ? 'bot-lid-simmer' : ''} transform={!animated ? 'rotate(-8 112 108)' : undefined}>
          <path d="M74 106 C 74 84, 246 84, 246 106 Z" fill={`url(#lidGrad_${uid})`} />
          <ellipse cx="160" cy="92" rx="64" ry="7" fill="none" stroke="#9E3F1E" strokeWidth="2" opacity="0.5" />
          <ellipse cx="160" cy="88" rx="40" ry="5" fill="none" stroke="#F08A65" strokeWidth="2" opacity="0.6" />
          <rect x="70" y="103" width="180" height="7" rx="3.5" fill="#B84B25" />
          <rect x="152" y="74" width="16" height="11" rx="3" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="72" rx="18" ry="6" fill={`url(#brassGrad_${uid})`} />
          <ellipse cx="160" cy="70.5" rx="13" ry="3" fill="#FFF0C2" opacity="0.55" />
        </g>

        {/* Digital Visor / Face Screen */}
        <rect x="104" y="130" width="112" height="72" rx="18" fill="#4A352D" />
        <rect x="108" y="134" width="104" height="64" rx="15" fill={`url(#screenGrad_${uid})`} />

        {/* Glowing Amber Facial Expression */}
        <g filter={`url(#ledGlow_${uid})`} className={animated ? 'bot-face-glow' : ''}>
          <ellipse cx="125" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />
          <ellipse cx="195" cy="177" rx="10" ry="6" fill={`url(#cheekBlush_${uid})`} />

          <path d="M126 147 Q 135 142 144 146" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />
          <path d="M176 146 Q 185 142 194 147" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="3" strokeLinecap="round" />

          <path d="M124 166 C 124 152, 146 152, 146 166 Z" fill={`url(#ledAmber_${uid})`} />
          <path d="M174 166 C 174 152, 196 152, 196 166 Z" fill={`url(#ledAmber_${uid})`} />

          <path d="M150 176 Q 160 187 170 176" fill="none" stroke={`url(#ledAmber_${uid})`} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Sage Gingham Neckerchief & Knot */}
        <g>
          <path d="M80 196 Q 160 226 240 196 L 238 209 Q 160 239 82 209 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" />
          <path d="M154 218 L 136 238 L 149 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M166 218 L 184 238 L 171 242 L 160 223 Z" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="151" y="211" width="18" height="14" rx="5" fill={`url(#gingham_${uid})`} stroke="#556651" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  );
}