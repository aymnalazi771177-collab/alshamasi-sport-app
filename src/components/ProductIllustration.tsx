import React from 'react';
import { ProductVisualType } from '../data/mockData';

interface ProductIllustrationProps {
  type: ProductVisualType;
  accentColor?: string;
  size?: number;
}

export const ProductIllustration: React.FC<ProductIllustrationProps> = ({
  type,
  accentColor = '#18181B',
  size = 96,
}) => {
  const darkTint = accentColor === '#FFFFFF' ? '#E4E4E7' : accentColor;
  const uid = React.useId().replace(/:/g, '');

  switch (type) {
    case 'shoe':
    case 'cleats':
      return (
        <svg width={size} height={size * 0.72} viewBox="0 0 220 150" fill="none">
          <defs>
            <radialGradient id={`sh_${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.22)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
            <linearGradient id={`up_${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="45%" stopColor={darkTint} />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
            <linearGradient id={`sole_${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F4F4F5" />
              <stop offset="100%" stopColor="#D4D4D8" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="132" rx="88" ry="10" fill={`url(#sh_${uid})`} />
          {/* Sculpted foam midsole */}
          <path
            d="M24 111C24 120 34 126 62 126H178C194 126 202 117 199 107C196 100 184 98 172 99L38 98C28 98 24 103 24 111Z"
            fill={`url(#sole_${uid})`}
            stroke="#D4D4D8"
            strokeWidth="1.5"
          />
          {/* Outsole rubber tread */}
          <path
            d="M32 123C55 127 152 127 188 122C182 126 164 128 110 128C56 128 38 126 32 123Z"
            fill="#18181B"
          />
          {/* Knit mesh upper */}
          <path
            d="M32 102C31 82 40 50 56 36C67 48 83 52 99 42C116 54 142 74 178 84C192 88 198 95 196 104C165 111 58 110 32 102Z"
            fill={`url(#up_${uid})`}
          />
          {/* Heel collar & mesh highlight */}
          <path
            d="M42 92C44 74 52 54 62 46C72 55 86 58 100 50C114 60 135 76 164 85"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
            fill="none"
          />
          {/* Iconic metallic swoosh */}
          <path
            d="M72 80C97 86 132 78 168 62C140 84 106 96 76 90C67 89 64 78 72 80Z"
            fill={type === 'cleats' ? '#F9DF0B' : '#F4F4F5'}
          />
          {/* Laces & eyelets */}
          <path
            d="M99 46L114 54M108 53L123 61M117 60L132 68M126 67L140 74"
            stroke="#D4D4D8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {type === 'cleats' && (
            <g fill="#F9DF0B">
              <rect x="42" y="124" width="8" height="6" rx="2" />
              <rect x="76" y="124" width="8" height="6" rx="2" />
              <rect x="132" y="124" width="8" height="6" rx="2" />
              <rect x="166" y="124" width="8" height="6" rx="2" />
            </g>
          )}
        </svg>
      );

    case 'tracksuit':
      return (
        <svg width={size} height={size * 0.92} viewBox="0 0 180 165" fill="none">
          <defs>
            <linearGradient id={`jk_${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="50%" stopColor={darkTint} />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="152" rx="54" ry="7" fill="rgba(0,0,0,0.12)" />
          {/* Stand-up sport collar */}
          <path d="M68 18L76 12H104L112 18L108 30H72L68 18Z" fill="#27272A" />
          {/* Full-zip training jacket */}
          <path
            d="M50 28L70 18H110L130 28L154 78L135 88L121 56V140H59V56L45 88L26 78L50 28Z"
            fill={`url(#jk_${uid})`}
          />
          {/* Subtle shoulder seams & center zipper */}
          <path d="M90 18V140" stroke="#52525B" strokeWidth="2.5" />
          <path d="M90 18V140" stroke="#18181B" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M66 56L59 125M114 56L121 125" stroke="rgba(255,255,255,0.09)" strokeWidth="2" />
          {/* Ribbed cuffs & hem */}
          <rect x="59" y="133" width="62" height="7" rx="2" fill="#09090B" />
          {/* Small chest emblem */}
          <circle cx="105" cy="48" r="3.5" fill="#F9DF0B" />
        </svg>
      );

    case 'tshirt':
      return (
        <svg width={size} height={size * 0.92} viewBox="0 0 180 160" fill="none">
          <defs>
            <linearGradient id={`ts_${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#3A3A40" />
              <stop offset="50%" stopColor={darkTint} />
              <stop offset="100%" stopColor="#0D0D10" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="148" rx="50" ry="6" fill="rgba(0,0,0,0.12)" />
          <path
            d="M52 26L72 16C77 26 103 26 108 16L128 26L154 58L134 72L120 54V140H60V54L46 72L26 58L52 26Z"
            fill={`url(#ts_${uid})`}
            stroke={accentColor === '#FFFFFF' ? '#D4D4D8' : 'none'}
            strokeWidth="2"
          />
          {/* Crew neck shadow */}
          <path d="M72 16C77 28 103 28 108 16" stroke="#27272A" strokeWidth="4" fill="none" />
          {/* Fabric fold highlights */}
          <path d="M74 62C78 88 76 112 72 134M106 58C104 86 108 110 112 134" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" strokeLinecap="round" />
          {/* Gold athletic mark */}
          <circle cx="106" cy="48" r="3.5" fill="#F9DF0B" />
        </svg>
      );

    case 'ball':
      return (
        <svg width={size} height={size * 0.92} viewBox="0 0 160 155" fill="none">
          <defs>
            <radialGradient id={`bl_${uid}`} cx="34%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#F4F4F5" />
              <stop offset="100%" stopColor="#B8B8BC" />
            </radialGradient>
            <clipPath id={`bc_${uid}`}><circle cx="80" cy="73" r="57" /></clipPath>
          </defs>
          <ellipse cx="80" cy="139" rx="45" ry="7" fill="rgba(0,0,0,0.16)" />
          <g clipPath={`url(#bc_${uid})`}>
            <circle cx="80" cy="73" r="57" fill={`url(#bl_${uid})`} />
            {/* Traditional football panel layout: central pentagon and surrounding hexagons */}
            <path d="M80 48L101 63L93 87H67L59 63L80 48Z" fill="#171717" stroke="#333" strokeWidth="1.5" />
            <path d="M80 15L101 21L108 39L101 63L80 48L59 63L52 39L59 21Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M23 51L40 37L52 39L59 63L40 78L19 70Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M137 51L120 37L108 39L101 63L120 78L141 70Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M40 78L59 63L67 87L59 110L40 119L23 100Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M120 78L101 63L93 87L101 110L120 119L137 100Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M59 110L67 87H93L101 110L80 133L59 125Z" fill="#F7F7F7" stroke="#777" strokeWidth="2" />
            <path d="M19 70L40 78L40 119L25 112L12 91Z" fill="#171717" />
            <path d="M141 70L120 78L120 119L135 112L148 91Z" fill="#171717" />
            <path d="M59 125L80 133L101 125L96 145H64Z" fill="#171717" />
            <ellipse cx="62" cy="39" rx="18" ry="9" transform="rotate(-25 62 39)" fill="rgba(255,255,255,0.6)" />
          </g>
          <circle cx="80" cy="73" r="57" stroke="#555" strokeWidth="1.8" />
        </svg>
      );

    case 'dumbbells':
      return (
        <svg width={size} height={size * 0.82} viewBox="0 0 180 140" fill="none">
          <defs>
            <linearGradient id={`chr_${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4F4F5" />
              <stop offset="50%" stopColor="#A1A1AA" />
              <stop offset="100%" stopColor="#52525B" />
            </linearGradient>
            <linearGradient id={`hex_${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="126" rx="66" ry="8" fill="rgba(0,0,0,0.14)" />
          {/* Rear dumbbell */}
          <g transform="translate(18, -12) rotate(-18 90 70)">
            <rect x="48" y="64" width="84" height="12" rx="4" fill={`url(#chr_${uid})`} />
            <polygon points="28,44 48,44 54,70 48,96 28,96 22,70" fill={`url(#hex_${uid})`} />
            <polygon points="132,44 152,44 158,70 152,96 132,96 126,70" fill={`url(#hex_${uid})`} />
          </g>
          {/* Front dumbbell */}
          <g transform="translate(0, 18) rotate(12 90 70)">
            <rect x="46" y="64" width="88" height="13" rx="4" fill={`url(#chr_${uid})`} />
            <polygon points="24,42 46,42 52,70 46,98 24,98 18,70" fill={`url(#hex_${uid})`} />
            <polygon points="134,42 156,42 162,70 156,98 134,98 128,70" fill={`url(#hex_${uid})`} />
            <polygon points="28,48 42,48 46,70 42,92 28,92 24,70" fill="rgba(255,255,255,0.08)" />
          </g>
        </svg>
      );

    case 'bag':
      return (
        <svg width={size} height={size * 0.82} viewBox="0 0 180 140" fill="none">
          <defs>
            <linearGradient id={`bg_${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="55%" stopColor={darkTint} />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="126" rx="64" ry="8" fill="rgba(0,0,0,0.14)" />
          <path d="M56 48C56 24 124 24 124 48" stroke="#18181B" strokeWidth="7" strokeLinecap="round" />
          <rect x="24" y="46" width="132" height="72" rx="18" fill={`url(#bg_${uid})`} />
          <rect x="52" y="65" width="76" height="38" rx="10" fill="#27272A" stroke="#3F3F46" strokeWidth="1.5" />
          <path d="M36 56H144" stroke="#52525B" strokeWidth="2.5" />
          <rect x="78" y="75" width="24" height="5" rx="2.5" fill="#F9DF0B" />
        </svg>
      );

    case 'yoga':
      return (
        <svg width={size} height={size * 0.86} viewBox="0 0 180 145" fill="none">
          <defs>
            <linearGradient id={`yg_${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="130" rx="62" ry="8" fill="rgba(0,0,0,0.12)" />
          <path
            d="M32 88L108 32C118 26 134 36 138 48C142 60 137 72 128 78L52 134L32 88Z"
            fill={`url(#yg_${uid})`}
          />
          <ellipse cx="42" cy="111" rx="16" ry="24" transform="rotate(-24 42 111)" fill="#3730A3" />
          <ellipse cx="42" cy="111" rx="7" ry="11" transform="rotate(-24 42 111)" fill="#A5B4FC" />
          {/* Wireless earbuds case beside mat */}
          <rect x="122" y="92" width="32" height="24" rx="9" fill="#18181B" />
          <rect x="128" y="96" width="20" height="4" rx="2" fill="#3F3F46" />
          <circle cx="110" cy="118" r="6" fill="#18181B" />
          <circle cx="110" cy="118" r="2.5" fill="#F9DF0B" />
        </svg>
      );
  }
};
