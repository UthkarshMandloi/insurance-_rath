import React from 'react';
import { motion } from 'framer-motion';

interface LevelProgressProps {
  currentXP: number;
  nextTierXP: number | null;
  progressPercent: number;
  nextTierName?: string;
  dark?: boolean;
}

export const LevelProgress: React.FC<LevelProgressProps> = ({
  currentXP,
  nextTierXP,
  progressPercent,
  nextTierName,
  dark = false,
}) => {
  return (
    <div className="space-y-1.5 w-full">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className={dark ? 'text-sky-100' : 'text-slate-600'}>
          {nextTierXP ? `${currentXP.toLocaleString()} / ${nextTierXP.toLocaleString()} XP` : `${currentXP.toLocaleString()} XP (Max Tier)`}
        </span>
        {nextTierName && (
          <span className={dark ? 'text-[#00A9E8]' : 'text-[#0866B2]'}>
            Next: {nextTierName}
          </span>
        )}
      </div>
      <div
        className={`w-full h-2.5 rounded-full overflow-hidden ${
          dark ? 'bg-white/15' : 'bg-slate-200/80'
        }`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-[#00A9E8] via-[#38BDF8] to-[#16A36A]"
        />
      </div>
    </div>
  );
};
