import React from 'react';
import { motion } from 'framer-motion';
import { RewardItem } from '../../types';
import { RewardObject3D } from '../illustrations/VisualAssets';

interface RewardProductCardProps {
  item: RewardItem;
  canAfford: boolean;
  onRedeem: (item: RewardItem) => void;
}

export const RewardProductCard: React.FC<RewardProductCardProps> = ({
  item,
  canAfford,
  onRedeem,
}) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl border border-slate-200/85 shadow-xs hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div
          className={`h-36 bg-gradient-to-br ${item.imageGradient} p-4 flex flex-col justify-between text-white relative overflow-hidden`}
        >
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs">
              {item.category}
            </span>
            {item.badge && (
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white text-[#002B5C]">
                {item.badge}
              </span>
            )}
          </div>
          <div className="flex items-end justify-between relative z-10">
            <span className="text-[11px] font-medium text-sky-100">{item.availability}</span>
            <RewardObject3D category={item.category} className="w-16 h-16 drop-shadow-md" />
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-base font-bold text-[#002B5C]">{item.title}</h3>
          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.description}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] text-slate-400 uppercase font-semibold">Point Cost</p>
          <p className="text-base font-extrabold text-[#0866B2]">
            {item.points.toLocaleString()} pts
          </p>
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => onRedeem(item)}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
            canAfford
              ? 'bg-[#002B5C] hover:bg-[#0866B2] text-white shadow-xs'
              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
          }`}
        >
          Redeem
        </motion.button>
      </div>
    </motion.div>
  );
};
