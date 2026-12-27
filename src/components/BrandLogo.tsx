import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'compact';
  theme?: 'dark' | 'light';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  theme = 'dark',
  className = '',
}) => {
  const isLightText = theme === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Original 360° Shield + Growth Leaf Symbol */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 shrink-0"
        aria-label="LIFEQUEST 360° Logo"
      >
        <defs>
          <linearGradient id="lqRing" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#087F79" />
            <stop offset="60%" stopColor="#27A65A" />
            <stop offset="100%" stopColor="#F3C75B" />
          </linearGradient>
          <linearGradient id="lqShield" x1="14" y1="12" x2="34" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#174E3D" />
            <stop offset="100%" stopColor="#087F79" />
          </linearGradient>
        </defs>
        {/* Continuous 360-degree journey arc */}
        <circle
          cx="24"
          cy="24"
          r="20.5"
          stroke="url(#lqRing)"
          strokeWidth="3"
          strokeDasharray="108 16"
          strokeLinecap="round"
        />
        {/* Protective Shield */}
        <path
          d="M24 11L34 15.2V23.8C34 30.4 29.7 35.8 24 38C18.3 35.8 14 30.4 14 23.8V15.2L24 11Z"
          fill="url(#lqShield)"
        />
        {/* Rising Growth Leaf / Arrow */}
        <path
          d="M19.5 26.5C21.5 21.5 25 18.5 29 17.5C28.5 22 25.5 25.5 20.5 27.5"
          stroke="#F3C75B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="17.5" r="2" fill="#FFFDF9" />
      </svg>

      {variant === 'full' && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-extrabold text-base sm:text-lg tracking-tight ${
                isLightText ? 'text-[#FFFDF9]' : 'text-[#174E3D]'
              }`}
            >
              LIFEQUEST{' '}
              <span className={isLightText ? 'text-[#F3C75B]' : 'text-[#087F79]'}>360°</span>
            </span>
          </div>
          <span
            className={`text-[10px] font-medium mt-0.5 ${
              isLightText ? 'text-white/75' : 'text-slate-500'
            }`}
          >
            Financial Wellness & Protection
          </span>
        </div>
      )}
    </div>
  );
};
