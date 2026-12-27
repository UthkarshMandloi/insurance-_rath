import React from 'react';
import { MembershipTierId } from '../../types';

export const ShieldAuraIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="shieldGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#00A9E8" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#00A9E8" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="shieldGrad" x1="16" y1="10" x2="64" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00A9E8" />
        <stop offset="50%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#shieldGlow)" />
    <path
      d="M40 10L64 19V37.5C64 52.8 53.7 65.5 40 70C26.3 65.5 16 52.8 16 37.5V19L40 10Z"
      fill="url(#shieldGrad)"
      stroke="#BAE6FD"
      strokeWidth="2"
    />
    <path
      d="M40 16L58 22.8V37.2C58 49.3 50.1 59.5 40 63.5V16Z"
      fill="white"
      fillOpacity="0.12"
    />
    <path
      d="M31 40.5L37 46.5L50 33.5"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuestAIIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="aiOrb" x1="15" y1="15" x2="65" y2="65" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="55%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="34" fill="#00A9E8" fillOpacity="0.14" />
    <rect x="16" y="18" width="48" height="44" rx="18" fill="url(#aiOrb)" stroke="#BAE6FD" strokeWidth="2" />
    <rect x="24" y="28" width="32" height="18" rx="9" fill="#001D3D" />
    <circle cx="33" cy="37" r="3.5" fill="#00A9E8" />
    <circle cx="47" cy="37" r="3.5" fill="#00A9E8" />
    <path d="M35 42C37.5 44 42.5 44 45 42" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
    <circle cx="40" cy="12" r="4" fill="#00A9E8" />
    <path d="M40 16V18" stroke="#0866B2" strokeWidth="2.5" />
  </svg>
);

export const SecureVaultIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="vaultGrad" x1="14" y1="14" x2="66" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    <rect x="12" y="16" width="56" height="48" rx="14" fill="url(#vaultGrad)" stroke="#7DD3FC" strokeWidth="2" />
    <rect x="18" y="22" width="44" height="36" rx="9" fill="#001D3D" stroke="#00A9E8" strokeOpacity="0.4" />
    <circle cx="40" cy="40" r="11" fill="#0866B2" stroke="#38BDF8" strokeWidth="2.5" />
    <circle cx="40" cy="40" r="4" fill="#FFFFFF" />
    <path d="M40 29V33M40 47V51M29 40H33M47 40H51" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
    <circle cx="63" cy="21" r="6" fill="#16A36A" />
    <path d="M60.5 21L62.2 22.8L65.5 19.3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ClaimCareIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="docGrad" x1="18" y1="12" x2="60" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E0F2FE" />
      </linearGradient>
    </defs>
    <rect x="18" y="10" width="40" height="54" rx="8" fill="url(#docGrad)" stroke="#0866B2" strokeWidth="2" />
    <rect x="26" y="21" width="24" height="4" rx="2" fill="#002B5C" fillOpacity="0.75" />
    <rect x="26" y="30" width="18" height="3.5" rx="1.75" fill="#0866B2" fillOpacity="0.45" />
    <rect x="26" y="38" width="22" height="3.5" rx="1.75" fill="#0866B2" fillOpacity="0.45" />
    <circle cx="54" cy="54" r="14" fill="#16A36A" stroke="#FFFFFF" strokeWidth="3" />
    <path d="M48 54.5L52 58.5L60.5 50" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TogetherShieldIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <circle cx="27" cy="27" r="8" fill="#0866B2" />
    <path d="M15 50C15 42.8 20.4 37 27 37C33.6 37 39 42.8 39 50" fill="#0866B2" fillOpacity="0.85" />
    <circle cx="53" cy="27" r="8" fill="#00A9E8" />
    <path d="M41 50C41 42.8 46.4 37 53 37C59.6 37 65 42.8 65 50" fill="#00A9E8" fillOpacity="0.85" />
    <path
      d="M40 34L54 39.5V49.5C54 58.5 48 65.8 40 68.5C32 65.8 26 58.5 26 49.5V39.5L40 34Z"
      fill="#002B5C"
      stroke="#FFFFFF"
      strokeWidth="2.5"
    />
    <path d="M35.5 50.5L38.8 53.8L45 47.2" stroke="#16A36A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TrophyGiftIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="goldTrophy" x1="22" y1="12" x2="58" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <circle cx="40" cy="38" r="32" fill="#FEF3C7" fillOpacity="0.65" />
    <path d="M24 18H56V32C56 41.5 48.8 49 40 49C31.2 49 24 41.5 24 32V18Z" fill="url(#goldTrophy)" />
    <path d="M24 22H16C16 30 19 35 24 35" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M56 22H64C64 30 61 35 56 35" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="36" y="49" width="8" height="10" fill="#D97706" />
    <rect x="28" y="59" width="24" height="6" rx="3" fill="#002B5C" />
    <path d="M40 24L42.2 28.5L47 29.2L43.5 32.6L44.3 37.4L40 35.1L35.7 37.4L36.5 32.6L33 29.2L37.8 28.5L40 24Z" fill="#FFFFFF" />
  </svg>
);

const TIER_GRADIENTS: Record<MembershipTierId, { c1: string; c2: string; rim: string; label: string }> = {
  bronze: { c1: '#F59E0B', c2: '#78350F', rim: '#FDE68A', label: 'B' },
  silver: { c1: '#E2E8F0', c2: '#475569', rim: '#F8FAFC', label: 'S' },
  gold: { c1: '#FACC15', c2: '#B45309', rim: '#FEF9C3', label: 'G' },
  platinum: { c1: '#38BDF8', c2: '#002B5C', rim: '#BAE6FD', label: 'P' },
  diamond: { c1: '#A855F7', c2: '#1E1B4B', rim: '#E9D5FF', label: 'D' },
};

export const TierBadge3D: React.FC<{ tier: MembershipTierId; className?: string }> = ({
  tier,
  className = 'w-12 h-12',
}) => {
  const g = TIER_GRADIENTS[tier];
  const gradId = `tier-${tier}`;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={g.c1} />
          <stop offset="100%" stopColor={g.c2} />
        </linearGradient>
      </defs>
      <path
        d="M32 4L52 14V32C52 45 43.5 55.5 32 60C20.5 55.5 12 45 12 32V14L32 4Z"
        fill={`url(#${gradId})`}
        stroke={g.rim}
        strokeWidth="2.5"
      />
      <circle cx="32" cy="31" r="12" fill="white" fillOpacity="0.2" />
      <path
        d="M32 21L34.9 26.8L41.3 27.7L36.6 32.2L37.7 38.6L32 35.6L26.3 38.6L27.4 32.2L22.7 27.7L29.1 26.8L32 21Z"
        fill="#FFFFFF"
      />
    </svg>
  );
};

export const RewardObject3D: React.FC<{ category: string; className?: string }> = ({
  category,
  className = 'w-16 h-16',
}) => {
  if (category === 'Smartwatches') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="30" y="8" width="20" height="14" rx="4" fill="#1E293B" />
        <rect x="30" y="58" width="20" height="14" rx="4" fill="#1E293B" />
        <rect x="20" y="18" width="40" height="44" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
        <rect x="25" y="23" width="30" height="34" rx="8" fill="#002B5C" />
        <circle cx="40" cy="40" r="10" stroke="#00A9E8" strokeWidth="3" strokeDasharray="48 16" />
        <path d="M40 35V40L43.5 42" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (category === 'Electronics' || category === 'Smartphones') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="22" y="10" width="36" height="60" rx="9" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2" />
        <rect x="26" y="16" width="28" height="46" rx="5" fill="#0866B2" />
        <circle cx="40" cy="36" r="9" fill="#00A9E8" fillOpacity="0.4" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M36.5 36L39 38.5L44 33.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="35" y="65" width="10" height="2" rx="1" fill="#94A3B8" />
      </svg>
    );
  }
  if (category === 'Travel') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="28" fill="#00A9E8" fillOpacity="0.2" />
        <path
          d="M16 44L34 38L44 18L50 20L45 36L60 32L64 36L45 45L42 60L37 59L37 46L20 49L16 44Z"
          fill="#FFFFFF"
          stroke="#BAE6FD"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  // Default: 3D Gift Box / Voucher
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <rect x="16" y="32" width="48" height="34" rx="7" fill="#FFFFFF" fillOpacity="0.95" />
      <rect x="12" y="22" width="56" height="14" rx="5" fill="#E0F2FE" />
      <rect x="36" y="22" width="8" height="44" fill="#00A9E8" />
      <path d="M40 22C34 14 24 14 24 20C24 22 30 22 40 22Z" fill="#38BDF8" />
      <path d="M40 22C46 14 56 14 56 20C56 22 50 22 40 22Z" fill="#0866B2" />
    </svg>
  );
};

export const PlayerAvatar3D: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="avatarBg" x1="10" y1="10" x2="86" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00A9E8" />
        <stop offset="55%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    <circle cx="48" cy="48" r="44" fill="url(#avatarBg)" stroke="#BAE6FD" strokeWidth="3" />
    <circle cx="48" cy="36" r="14" fill="#FDE68A" />
    <path
      d="M34 33C34 24 40 20 48 20C56 20 62 24 62 33C58 29 53 27 48 27C43 27 38 29 34 33Z"
      fill="#0F172A"
    />
    <path
      d="M24 78C26 62 35 54 48 54C61 54 70 62 72 78"
      fill="#FFFFFF"
      fillOpacity="0.92"
    />
    <path d="M48 56L56 64L48 76L40 64L48 56Z" fill="#00A9E8" />
    <circle cx="75" cy="23" r="8" fill="#FACC15" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M75 19V27M71 23H79" stroke="#002B5C" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const RewardChest3D: React.FC<{ isOpen?: boolean; className?: string }> = ({
  isOpen = true,
  className = 'w-24 h-24',
}) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="chestGlow" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stopColor="#FACC15" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="chestBody" x1="20" y1="42" x2="76" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0866B2" />
        <stop offset="100%" stopColor="#002B5C" />
      </linearGradient>
    </defs>
    {isOpen && <circle cx="48" cy="36" r="34" fill="url(#chestGlow)" />}
    {/* Chest Lid */}
    <path
      d={isOpen ? 'M18 34C18 22 30 14 48 14C66 14 78 22 78 34L74 42H22L18 34Z' : 'M18 42C18 30 30 24 48 24C66 24 78 30 78 42H18Z'}
      fill="#002B5C"
      stroke="#FACC15"
      strokeWidth="2.5"
    />
    {/* Golden Light Beam when open */}
    {isOpen && (
      <path d="M26 42L36 16H60L70 42H26Z" fill="#FDE047" fillOpacity="0.35" />
    )}
    {/* Chest Base */}
    <rect x="20" y="42" width="56" height="36" rx="8" fill="url(#chestBody)" stroke="#FACC15" strokeWidth="2.5" />
    <rect x="20" y="48" width="56" height="6" fill="#FACC15" fillOpacity="0.85" />
    <rect x="42" y="44" width="12" height="14" rx="3" fill="#FACC15" stroke="#002B5C" strokeWidth="1.5" />
    <circle cx="48" cy="51" r="2" fill="#002B5C" />
  </svg>
);

