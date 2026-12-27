import React from 'react';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, Award } from 'lucide-react';
import { AchievementItem } from '../../types';

interface AchievementBadgeProps {
  achievement: AchievementItem;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  const unlocked = achievement.unlocked;

  return (
    <motion.div
      layout
      initial={false}
      animate={{ scale: unlocked ? 1 : 0.99 }}
      className={`rounded-2xl p-4 border transition-all flex items-start gap-3.5 ${
        unlocked
          ? 'bg-gradient-to-br from-white to-[#F4F8FC] border-[#0866B2]/35 shadow-sm'
          : 'bg-slate-50/80 border-slate-200/80 opacity-70 grayscale-[35%]'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
          unlocked
            ? 'bg-gradient-to-br from-[#002B5C] via-[#0866B2] to-[#00A9E8] text-white shadow-sm'
            : 'bg-slate-200 text-slate-500'
        }`}
      >
        {unlocked ? <Award className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0866B2]">
            {achievement.category}
          </span>
          {unlocked ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#16A36A] bg-[#16A36A]/10 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" /> Unlocked
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-slate-500">
              +{achievement.xpBonus} XP
            </span>
          )}
        </div>
        <h4 className="text-sm font-bold text-[#002B5C] mt-0.5 truncate">{achievement.title}</h4>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{achievement.description}</p>
      </div>
    </motion.div>
  );
};
