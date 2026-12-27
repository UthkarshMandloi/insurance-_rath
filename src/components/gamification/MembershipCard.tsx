import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { getTierForXP } from '../../data/mockData';
import { TierBadge3D } from '../illustrations/VisualAssets';
import { PointsCounter } from './PointsCounter';
import { LevelProgress } from './LevelProgress';
import { useApp } from '../../context/AppContext';

interface MembershipCardProps {
  name: string;
  roleLabel: string;
  points: number;
  subtitle?: string;
}

export const MembershipCard: React.FC<MembershipCardProps> = ({
  name,
  roleLabel,
  points,
  subtitle,
}) => {
  const { current, next, progressPercent } = getTierForXP(points);
  const { soundEnabled, toggleSound, openLoginModal } = useApp();

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${current.gradient} p-6 sm:p-7 text-white shadow-xl`}
    >
      {/* Decorative soft glow */}
      <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-14 w-40 h-40 rounded-full bg-[#00A9E8]/20 blur-2xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="shrink-0 bg-white/10 backdrop-blur-xs p-2 rounded-2xl border border-white/20">
            <TierBadge3D tier={current.id} className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-[#00A9E8]" />
                {current.name}
              </span>
              <span className="text-xs text-sky-200 font-medium">{roleLabel}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">{name}</h1>
            {subtitle && <p className="text-xs text-sky-100/90 max-w-md">{subtitle}</p>}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl px-5 py-3.5 min-w-[200px]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
                Total Balance
              </span>
              <button
                onClick={toggleSound}
                className="p-1 rounded-lg hover:bg-white/15 transition-colors text-sky-100"
                title={soundEnabled ? 'Mute celebration sound' : 'Enable gentle celebration sound'}
                aria-label="Toggle celebration sound"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold mt-0.5">
              <PointsCounter value={points} suffix=" XP" />
            </div>
            <div className="mt-2.5">
              <LevelProgress
                currentXP={points}
                nextTierXP={next ? next.minXP : null}
                progressPercent={progressPercent}
                nextTierName={next?.name}
                dark
              />
            </div>
          </div>

          <button
            onClick={openLoginModal}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold transition-colors self-start sm:self-auto"
          >
            Switch Role
          </button>
        </div>
      </div>
    </div>
  );
};
