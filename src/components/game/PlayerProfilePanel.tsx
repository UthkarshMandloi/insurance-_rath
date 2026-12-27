import React from 'react';
import { Volume2, VolumeX, Sparkles, Compass, CheckCircle2, Shield } from 'lucide-react';
import { getTierForXP } from '../../data/mockData';
import { PlayerAvatar3D, TierBadge3D } from '../illustrations/VisualAssets';
import { PointsCounter } from '../gamification/PointsCounter';
import { LevelProgress } from '../gamification/LevelProgress';
import { useApp } from '../../context/AppContext';

interface PlayerProfilePanelProps {
  name: string;
  points: number;
  completedQuests: number;
  totalQuests: number;
  wellnessScore: number;
}

export const PlayerProfilePanel: React.FC<PlayerProfilePanelProps> = ({
  name,
  points,
  completedQuests,
  totalQuests,
  wellnessScore,
}) => {
  const { current, next, progressPercent } = getTierForXP(points);
  const { soundEnabled, toggleSound, openLoginModal } = useApp();

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${current.gradient} p-6 sm:p-7 text-white shadow-xl border border-white/15`}
    >
      <div className="absolute -right-12 -top-12 w-52 h-52 rounded-full bg-[#00A9E8]/20 blur-3xl pointer-events-none" />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Character Identity */}
        <div className="lg:col-span-6 flex items-center gap-4">
          <div className="relative shrink-0">
            <PlayerAvatar3D className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-lg" />
            <div className="absolute -bottom-1 -right-1 bg-white/15 backdrop-blur-md p-1 rounded-xl border border-white/30">
              <TierBadge3D tier={current.id} className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                <Sparkles className="w-3 h-3" />
                {current.name}
              </span>
              <span className="text-[11px] text-sky-200 font-medium">Financial Explorer</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate">
              {name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sky-100">
              <span className="inline-flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-[#00A9E8]" />
                Wellness Score: <strong>{wellnessScore}/100</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                Quests: <strong>{completedQuests}/{totalQuests}</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#FACC15]" />
                Regions: <strong>5/5</strong>
              </span>
            </div>
          </div>
        </div>

        {/* XP & Tier Progression Box */}
        <div className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-4">
          <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl px-5 py-4 flex-1 max-w-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
                Reward & XP Balance
              </span>
              <button
                onClick={toggleSound}
                className="p-1 rounded-lg hover:bg-white/15 transition-colors text-sky-100"
                title={soundEnabled ? 'Mute sound effects' : 'Enable gentle sound effects'}
                aria-label="Toggle sound effects"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold mt-0.5 text-[#FACC15]">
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
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold transition-colors self-start sm:self-center shrink-0"
          >
            Switch Role
          </button>
        </div>
      </div>
    </div>
  );
};
