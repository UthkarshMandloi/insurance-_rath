import React from 'react';

export const ProtectionKingdomIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="pkTop" x1="20" y1="70" x2="220" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#34D399" />
        <stop offset="55%" stopColor="#16A36A" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
      <linearGradient id="pkRock" x1="40" y1="115" x2="180" y2="188" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="55%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
    </defs>
    {/* Floating Underside Rock */}
    <path d="M36 116L120 186L204 116L170 100H70L36 116Z" fill="url(#pkRock)" />
    <path d="M68 135L120 186L138 140Z" fill="#451A03" fillOpacity="0.45" />
    {/* Lush Emerald Island Base */}
    <ellipse cx="120" cy="112" rx="92" ry="30" fill="url(#pkTop)" stroke="#A7F3D0" strokeWidth="2.5" />
    {/* Protective Castle */}
    <rect x="88" y="54" width="64" height="46" rx="4" fill="#F8FAFC" stroke="#002B5C" strokeWidth="2" />
    <rect x="78" y="42" width="18" height="58" rx="3" fill="#E2E8F0" stroke="#002B5C" strokeWidth="2" />
    <rect x="144" y="42" width="18" height="58" rx="3" fill="#E2E8F0" stroke="#002B5C" strokeWidth="2" />
    <path d="M75 44L87 24L99 44H75Z" fill="#0866B2" />
    <path d="M141 44L153 24L165 44H141Z" fill="#0866B2" />
    <path d="M104 54L120 26L136 54H104Z" fill="#002B5C" />
    {/* Glowing Shield Monument */}
    <path
      d="M120 62L133 67V78C133 87 127 93 120 96C113 93 107 87 107 78V67L120 62Z"
      fill="#00A9E8"
      stroke="#FFFFFF"
      strokeWidth="2"
    />
    <path d="M115 79L118.5 82.5L125.5 75.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Family Home */}
    <rect x="46" y="88" width="24" height="18" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
    <path d="M43 89L58 76L73 89H43Z" fill="#EF4444" />
    {/* Stylized Trees */}
    <circle cx="178" cy="86" r="11" fill="#10B981" />
    <circle cx="190" cy="92" r="9" fill="#059669" />
    <rect x="176" y="96" width="4" height="10" fill="#78350F" />
  </svg>
);

export const SavingsValleyIsland: React.FC<{ className?: string }> = ({
  className = 'w-52 h-44',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="svTop" x1="20" y1="80" x2="220" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Rock Underside */}
    <path d="M40 116L120 184L200 116L165 100H75L40 116Z" fill="#92400E" />
    <ellipse cx="120" cy="112" rx="88" ry="28" fill="url(#svTop)" stroke="#FEF9C3" strokeWidth="2.5" />
    {/* Rolling Golden Hills */}
    <path d="M52 108C70 84 104 84 122 108H52Z" fill="#FBBF24" />
    {/* Open Treasure Chest */}
    <rect x="92" y="72" width="52" height="32" rx="6" fill="#002B5C" stroke="#FACC15" strokeWidth="2.5" />
    <path d="M88 72C92 56 144 56 148 72H88Z" fill="#0866B2" stroke="#FACC15" strokeWidth="2.5" />
    <rect x="113" y="74" width="10" height="12" rx="2" fill="#FACC15" />
    {/* Floating Gold Coins */}
    <circle cx="72" cy="78" r="9" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="164" cy="74" r="10" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="176" cy="92" r="7" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
    {/* Mini Vault Dome */}
    <rect x="150" y="92" width="26" height="18" rx="4" fill="#E2E8F0" stroke="#002B5C" strokeWidth="1.8" />
    <circle cx="163" cy="101" r="5" fill="#0866B2" />
  </svg>
);

export const WealthHorizonIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="whTop" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="50%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    {/* Crystal Underside */}
    <path d="M38 116L120 188L202 116L160 100H80L38 116Z" fill="#312E81" />
    <path d="M88 135L120 188L142 135Z" fill="#4F46E5" fillOpacity="0.6" />
    <ellipse cx="120" cy="112" rx="90" ry="28" fill="url(#whTop)" stroke="#E0F2FE" strokeWidth="2.5" />
    {/* Futuristic Glowing Towers */}
    <rect x="104" y="34" width="32" height="72" rx="6" fill="#002B5C" stroke="#38BDF8" strokeWidth="2" />
    <path d="M104 42L120 16L136 42H104Z" fill="#00A9E8" />
    <rect x="114" y="50" width="12" height="36" rx="3" fill="#38BDF8" fillOpacity="0.85" />
    {/* Lavender & Blue Crystals */}
    <path d="M62 104L74 62L88 104H62Z" fill="#A855F7" stroke="#E9D5FF" strokeWidth="1.5" />
    <path d="M152 104L168 56L182 104H152Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
    <path d="M174 106L186 76L196 106H174Z" fill="#818CF8" stroke="#E0E7FF" strokeWidth="1.5" />
  </svg>
);

export const WellnessIslandSVG: React.FC<{ className?: string }> = ({
  className = 'w-52 h-44',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="wiTop" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBCFE8" />
        <stop offset="55%" stopColor="#F472B6" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
      <linearGradient id="waterfallGrad" x1="120" y1="110" x2="120" y2="190" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#00A9E8" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    {/* Rock Underside */}
    <path d="M40 116L120 182L200 116L165 100H75L40 116Z" fill="#831843" fillOpacity="0.75" />
    {/* Waterfall Cascading Down */}
    <rect x="108" y="114" width="24" height="72" rx="8" fill="url(#waterfallGrad)" />
    {/* Pastel Pink Island Top */}
    <ellipse cx="120" cy="112" rx="88" ry="28" fill="url(#wiTop)" stroke="#FCE7F3" strokeWidth="2.5" />
    {/* Cherry Blossom Trees */}
    <rect x="70" y="84" width="6" height="22" fill="#78350F" />
    <circle cx="73" cy="74" r="18" fill="#F9A8D4" stroke="#FDF2F8" strokeWidth="2" />
    <circle cx="62" cy="80" r="12" fill="#F472B6" />
    <rect x="162" y="86" width="6" height="20" fill="#78350F" />
    <circle cx="165" cy="76" r="16" fill="#F9A8D4" stroke="#FDF2F8" strokeWidth="2" />
    {/* Wellness Pavilion */}
    <rect x="102" y="78" width="36" height="24" rx="4" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.8" />
    <path d="M96 80L120 62L144 80H96Z" fill="#EC4899" />
  </svg>
);

export const RewardsArenaIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="raTop" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    {/* Underside */}
    <path d="M36 116L120 186L204 116L168 100H72L36 116Z" fill="#1E1B4B" />
    <ellipse cx="120" cy="112" rx="92" ry="30" fill="url(#raTop)" stroke="#BAE6FD" strokeWidth="2.5" />
    {/* Grand Trophy & Arena Arch */}
    <path d="M84 102V64C84 44 156 44 156 64V102" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
    <path d="M104 62H136V76C136 85 129 92 120 92C111 92 104 85 104 76V62Z" fill="#FACC15" />
    <rect x="116" y="92" width="8" height="10" fill="#D97706" />
    {/* Gift Boxes */}
    <rect x="54" y="86" width="22" height="18" rx="3" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />
    <rect x="63" y="86" width="4" height="18" fill="#FACC15" />
    <rect x="164" y="86" width="22" height="18" rx="3" fill="#16A36A" stroke="#FFFFFF" strokeWidth="1.5" />
    <rect x="173" y="86" width="4" height="18" fill="#FACC15" />
  </svg>
);
