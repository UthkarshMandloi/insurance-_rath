import React from 'react';

export const ProtectionKingdomIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="pkGrass" x1="20" y1="70" x2="220" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78C94A" />
        <stop offset="60%" stopColor="#27A65A" />
        <stop offset="100%" stopColor="#174E3D" />
      </linearGradient>
      <linearGradient id="pkUnder" x1="50" y1="120" x2="170" y2="190" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D66ACB" />
        <stop offset="55%" stopColor="#933FBA" />
        <stop offset="100%" stopColor="#4C1D95" />
      </linearGradient>
    </defs>
    {/* Faceted Mystic Purple Under-Rock */}
    <path d="M36 120L120 190L204 120L174 106H66L36 120Z" fill="url(#pkUnder)" />
    <path d="M68 134L120 190L142 138Z" fill="#174E3D" fillOpacity="0.28" />
    {/* Coral / Terracotta Cliff Rim */}
    <path d="M30 112C30 128 70 138 120 138C170 138 210 128 210 112V120C210 136 170 146 120 146C70 146 30 136 30 120V112Z" fill="#F28B55" />
    {/* Lush Tropical Green Plateau */}
    <ellipse cx="120" cy="112" rx="90" ry="28" fill="url(#pkGrass)" stroke="#FFFDF9" strokeOpacity="0.7" strokeWidth="2" />
    {/* Winding Turquoise River */}
    <path d="M84 126C95 112 132 114 146 132" stroke="#087F79" strokeWidth="10" strokeLinecap="round" />
    <path d="M86 126C96 113 130 115 144 131" stroke="#2DD4BF" strokeWidth="4" strokeLinecap="round" />
    {/* Protective Castle */}
    <rect x="92" y="54" width="56" height="44" rx="4" fill="#FFFDF9" stroke="#174E3D" strokeWidth="2" />
    <rect x="82" y="42" width="16" height="56" rx="3" fill="#B9B5E8" stroke="#174E3D" strokeWidth="2" />
    <rect x="142" y="42" width="16" height="56" rx="3" fill="#B9B5E8" stroke="#174E3D" strokeWidth="2" />
    <path d="M79 44L90 26L101 44H79Z" fill="#087F79" />
    <path d="M139 44L150 26L161 44H139Z" fill="#087F79" />
    <path d="M105 54L120 28L135 54H105Z" fill="#933FBA" />
    {/* Glowing Shield Monument */}
    <path
      d="M120 62L132 67V77C132 85 126.5 91 120 94C113.5 91 108 85 108 77V67L120 62Z"
      fill="#0866B2"
      stroke="#F3C75B"
      strokeWidth="2"
    />
    <path d="M115.5 78L118.8 81.5L125 75" stroke="#FFFDF9" strokeWidth="2.3" strokeLinecap="round" />
    {/* Bulbous Tropical & Purple Trees */}
    <rect x="52" y="84" width="5" height="18" fill="#78350F" />
    <circle cx="54" cy="76" r="14" fill="#78C94A" stroke="#27A65A" strokeWidth="1.5" />
    <rect x="178" y="84" width="5" height="18" fill="#78350F" />
    <circle cx="180" cy="75" r="14" fill="#933FBA" />
    <circle cx="189" cy="80" r="10" fill="#D66ACB" />
  </svg>
);

export const SavingsValleyIsland: React.FC<{ className?: string }> = ({
  className = 'w-52 h-44',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="svGrass" x1="25" y1="80" x2="215" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3C75B" />
        <stop offset="55%" stopColor="#78C94A" />
        <stop offset="100%" stopColor="#27A65A" />
      </linearGradient>
    </defs>
    {/* Faceted Under-Rock */}
    <path d="M40 120L120 186L200 120L168 106H72L40 120Z" fill="#933FBA" />
    <path d="M34 112C34 126 72 136 120 136C168 136 206 126 206 112V120C206 134 168 144 120 144C72 144 34 134 34 120V112Z" fill="#F28B55" />
    <ellipse cx="120" cy="112" rx="86" ry="26" fill="url(#svGrass)" stroke="#FFFDF9" strokeOpacity="0.7" strokeWidth="2" />
    {/* Rolling Golden-Green Hills */}
    <path d="M52 108C70 84 104 84 122 108H52Z" fill="#F3C75B" />
    {/* Open Treasure Chest */}
    <rect x="92" y="72" width="52" height="32" rx="6" fill="#174E3D" stroke="#F3C75B" strokeWidth="2.5" />
    <path d="M88 72C92 56 144 56 148 72H88Z" fill="#087F79" stroke="#F3C75B" strokeWidth="2.5" />
    <rect x="113" y="74" width="10" height="12" rx="2" fill="#F3C75B" />
    {/* Floating Gold Coins & Coral Accents */}
    <circle cx="70" cy="78" r="9" fill="#F3C75B" stroke="#FFFDF9" strokeWidth="2" />
    <circle cx="164" cy="74" r="10" fill="#F3C75B" stroke="#FFFDF9" strokeWidth="2" />
    <circle cx="178" cy="94" r="7" fill="#F28B55" stroke="#FFFDF9" strokeWidth="1.5" />
  </svg>
);

export const WealthHorizonIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="whGrass" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78C94A" />
        <stop offset="50%" stopColor="#087F79" />
        <stop offset="100%" stopColor="#174E3D" />
      </linearGradient>
    </defs>
    <path d="M38 120L120 188L202 120L166 106H74L38 120Z" fill="#933FBA" />
    <path d="M32 112C32 126 72 136 120 136C168 136 208 126 208 112V120C208 134 168 144 120 144C72 144 32 134 32 120V112Z" fill="#F28B55" />
    <ellipse cx="120" cy="112" rx="88" ry="27" fill="url(#whGrass)" stroke="#B9B5E8" strokeWidth="2" />
    {/* Glowing Crystal Spire */}
    <rect x="104" y="36" width="32" height="70" rx="6" fill="#002B5C" stroke="#B9B5E8" strokeWidth="2" />
    <path d="M104 42L120 18L136 42H104Z" fill="#087F79" />
    <rect x="114" y="50" width="12" height="34" rx="3" fill="#F3C75B" fillOpacity="0.9" />
    {/* Mystic Purple & Orchid Crystals */}
    <path d="M60 104L74 62L88 104H60Z" fill="#933FBA" stroke="#D66ACB" strokeWidth="1.5" />
    <path d="M154 104L168 58L182 104H154Z" fill="#D66ACB" stroke="#FFFDF9" strokeWidth="1.5" />
    <path d="M174 106L186 78L196 106H174Z" fill="#B9B5E8" stroke="#FFFDF9" strokeWidth="1.5" />
  </svg>
);

export const WellnessIslandSVG: React.FC<{ className?: string }> = ({
  className = 'w-52 h-44',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="wiGrass" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78C94A" />
        <stop offset="55%" stopColor="#27A65A" />
        <stop offset="100%" stopColor="#087F79" />
      </linearGradient>
      <linearGradient id="wiWaterfall" x1="120" y1="112" x2="120" y2="188" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2DD4BF" />
        <stop offset="100%" stopColor="#087F79" stopOpacity="0.25" />
      </linearGradient>
    </defs>
    <path d="M40 120L120 184L200 120L168 106H72L40 120Z" fill="#D66ACB" />
    <path d="M34 112C34 126 72 136 120 136C168 136 206 126 206 112V120C206 134 168 144 120 144C72 144 34 134 34 120V112Z" fill="#F28B55" />
    {/* Cascading Waterfall */}
    <rect x="108" y="114" width="24" height="72" rx="8" fill="url(#wiWaterfall)" />
    <ellipse cx="120" cy="112" rx="86" ry="26" fill="url(#wiGrass)" stroke="#FFFDF9" strokeOpacity="0.7" strokeWidth="2" />
    {/* Orchid Pink & Purple Canopy Trees */}
    <rect x="68" y="84" width="6" height="22" fill="#78350F" />
    <circle cx="71" cy="72" r="18" fill="#D66ACB" stroke="#FFFDF9" strokeWidth="1.5" />
    <circle cx="60" cy="78" r="12" fill="#933FBA" />
    <rect x="162" y="86" width="6" height="20" fill="#78350F" />
    <circle cx="165" cy="74" r="16" fill="#933FBA" stroke="#FFFDF9" strokeWidth="1.5" />
    {/* Wellness Pavilion */}
    <rect x="102" y="78" width="36" height="24" rx="4" fill="#FFFDF9" stroke="#174E3D" strokeWidth="1.8" />
    <path d="M96 80L120 62L144 80H96Z" fill="#F28B55" />
  </svg>
);

export const RewardsArenaIsland: React.FC<{ className?: string }> = ({
  className = 'w-56 h-48',
}) => (
  <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="raGrass" x1="30" y1="80" x2="210" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78C94A" />
        <stop offset="50%" stopColor="#27A65A" />
        <stop offset="100%" stopColor="#087F79" />
      </linearGradient>
    </defs>
    <path d="M36 120L120 188L204 120L170 106H70L36 120Z" fill="#933FBA" />
    <path d="M30 112C30 126 70 136 120 136C170 136 210 126 210 112V120C210 134 170 144 120 144C70 144 30 134 30 120V112Z" fill="#F28B55" />
    <ellipse cx="120" cy="112" rx="90" ry="28" fill="url(#raGrass)" stroke="#F3C75B" strokeWidth="2" />
    {/* Grand Trophy & Arena Arch */}
    <path d="M84 102V64C84 44 156 44 156 64V102" stroke="#F3C75B" strokeWidth="6" strokeLinecap="round" />
    <path d="M104 62H136V76C136 85 129 92 120 92C111 92 104 85 104 76V62Z" fill="#F3C75B" />
    <rect x="116" y="92" width="8" height="10" fill="#F28B55" />
    {/* Gift Boxes */}
    <rect x="54" y="86" width="22" height="18" rx="3" fill="#D66ACB" stroke="#FFFDF9" strokeWidth="1.5" />
    <rect x="63" y="86" width="4" height="18" fill="#F3C75B" />
    <rect x="164" y="86" width="22" height="18" rx="3" fill="#087F79" stroke="#FFFDF9" strokeWidth="1.5" />
    <rect x="173" y="86" width="4" height="18" fill="#F3C75B" />
  </svg>
);
