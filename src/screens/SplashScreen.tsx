import React from 'react';
import { BrandLogo } from '../components/BrandLogo';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div
      onClick={onStart}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onStart();
      }}
      style={{
        flex: 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        background:
          'linear-gradient(180deg, #FFEE00 0%, #F9DF0B 38%, #DEC309 53%, #5F5414 68%, #1E1E11 84%, #11120B 100%)',
        padding: '104px 24px 44px',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
    >
      {/* Top Centered Brand Logo */}
      <div style={{ zIndex: 3 }}>
        <BrandLogo variant="splash" />
      </div>

      {/* Detailed Mukalla Coastline, Mountains, Lighthouse & Boats Silhouette */}
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '50%',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="mukallaSun" cx="48%" cy="40%" r="48%">
            <stop offset="0%" stopColor="#FFF04D" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#C9A80C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1B1B0F" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="195" cy="128" r="115" fill="url(#mukallaSun)" />

        {/* Distant Hadhramaut Mountain Ridge */}
        <path
          d="M0 148 L36 122 L76 135 L118 98 L158 112 L198 76 L242 98 L276 80 L318 108 L364 90 L400 105 L400 320 L0 320 Z"
          fill="#4A4217"
          opacity="0.72"
        />
        {/* Mid-ground Cliff & Coastal Skyline */}
        <path
          d="M0 176 L58 158 L108 164 L148 142 L188 168 L234 152 L286 160 L345 144 L400 164 L400 320 L0 320 Z"
          fill="#262410"
        />
        {/* Mukalla Coastal Town & Fort Silhouette */}
        <path
          d="M210 190 H245 V178 H258 V190 H298 V170 H315 V190 H365 V180 H400 V212 H210 Z"
          fill="#17170C"
        />
        {/* Tall Lighthouse / Minaret Tower on Right */}
        <path d="M274 188 L280 118 L293 118 L299 188 Z" fill="#17170C" />
        <rect x="278" y="110" width="17" height="8" rx="1.5" fill="#17170C" />
        <path d="M281 110 L286.5 96 L292 110 Z" fill="#17170C" />
        <circle cx="286.5" cy="107" r="3.5" fill="#F9DF0B" opacity="0.9" />

        {/* Sea Surface & Golden Horizon Reflections */}
        <rect x="0" y="206" width="400" height="114" fill="#14150C" />
        <ellipse cx="195" cy="212" rx="140" ry="7" fill="#C9AE14" opacity="0.22" />
        <path
          d="M115 224 H255 M145 236 H235 M95 248 H215 M160 262 H245"
          stroke="#E5C818"
          strokeOpacity="0.28"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Traditional Boats on Left */}
        <path d="M36 212 L84 212 L75 221 L44 221 Z" fill="#0F1009" />
        <rect x="53" y="204" width="16" height="8" rx="1" fill="#19190F" />
        <path d="M108 214 L138 214 L132 220 L114 220 Z" fill="#0F1009" />
      </svg>

      {/* Bottom Tagline matching exact template */}
      <div
        style={{
          zIndex: 3,
          textAlign: 'center',
          marginBottom: '6px',
        }}
      >
        <p
          style={{
            color: '#F9DF0B',
            fontSize: '14.5px',
            fontWeight: 700,
            letterSpacing: '0.1px',
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          }}
        >
          رياضتك ... من المكلا إلى كل حضرموت
        </p>
      </div>
    </div>
  );
};
