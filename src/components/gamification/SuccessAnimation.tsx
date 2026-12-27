import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTierForXP } from '../../data/mockData';
import { LevelProgress } from './LevelProgress';
import { PointsCounter } from './PointsCounter';
import { RewardChest3D } from '../illustrations/VisualAssets';

const CONFETTI_COLORS = ['#087F79', '#27A65A', '#F3C75B', '#F28B55', '#933FBA', '#D66ACB'];

export const SuccessAnimation: React.FC = () => {
  const { celebration, closeCelebration } = useApp();
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {celebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002B5C]/50 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-center shadow-[0_20px_60px_rgba(22,163,106,0.22)] border border-[#16A36A]/25 overflow-hidden"
          >
            {/* Subtle green top glow */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#16A36A]/10 to-transparent pointer-events-none" />

            {/* Celebratory Confetti Particles */}
            {celebration.showConfetti && !prefersReduced && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 16 }).map((_, idx) => {
                  const angle = (idx / 16) * Math.PI * 2;
                  const dist = 85 + (idx % 3) * 35;
                  return (
                    <motion.span
                      key={idx}
                      initial={{ x: '50%', y: '28%', scale: 0, opacity: 1 }}
                      animate={{
                        x: `calc(50% + ${Math.cos(angle) * dist}px)`,
                        y: `calc(28% + ${Math.sin(angle) * dist}px)`,
                        scale: [0, 1.2, 0.8],
                        opacity: [1, 1, 0],
                        rotate: idx * 45,
                      }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      style={{ backgroundColor: CONFETTI_COLORS[idx % CONFETTI_COLORS.length] }}
                      className="absolute w-2.5 h-2.5 rounded-full"
                    />
                  );
                })}
              </div>
            )}

            <button
              onClick={closeCelebration}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close success dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* UPI-Style Large Animated Green Checkmark OR Reward Chest Opening */}
            {celebration.isChestReward ? (
              <motion.div
                initial={{ scale: 0.7, rotate: -6 }}
                animate={{ scale: [0.7, 1.08, 1], rotate: [0, 3, 0] }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative mx-auto w-24 h-24 flex items-center justify-center mb-3"
              >
                <RewardChest3D isOpen className="w-24 h-24 drop-shadow-lg" />
              </motion.div>
            ) : (
              <div className="relative mx-auto w-20 h-20 rounded-full bg-[#16A36A]/15 flex items-center justify-center mb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="w-16 h-16 rounded-full bg-[#16A36A] flex items-center justify-center shadow-lg shadow-[#16A36A]/30"
                >
                  <svg viewBox="0 0 36 36" className="w-9 h-9 text-white" fill="none">
                    <motion.path
                      d="M9 18.5L15 24.5L27 12"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    />
                  </svg>
                </motion.div>
              </div>
            )}

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#002B5C]">
              {celebration.title}
            </h2>

            {celebration.xpEarned && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-sm font-extrabold">
                <Sparkles className="w-4 h-4" />+{celebration.xpEarned} XP Earned
              </div>
            )}

            {celebration.pointsDelta && celebration.pointsDelta < 0 && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0866B2]/10 text-[#0866B2] text-sm font-extrabold">
                {celebration.pointsDelta.toLocaleString()} Points Redeemed
              </div>
            )}

            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{celebration.subtitle}</p>
            <p className="text-xs font-semibold text-[#16A36A] mt-1">
              Your journey is progressing!
            </p>

            {/* Updated Balance & Membership Progress */}
            {typeof celebration.updatedBalance === 'number' && (
              <div className="mt-5 p-4 rounded-2xl bg-[#F4F8FC] border border-slate-200/80 text-left space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-semibold">Updated Balance</span>
                  <span className="text-base font-extrabold text-[#002B5C]">
                    <PointsCounter value={celebration.updatedBalance} suffix=" XP" />
                  </span>
                </div>
                {(() => {
                  const tierInfo = getTierForXP(celebration.updatedBalance);
                  return (
                    <LevelProgress
                      currentXP={celebration.updatedBalance}
                      nextTierXP={tierInfo.next ? tierInfo.next.minXP : null}
                      progressPercent={tierInfo.progressPercent}
                      nextTierName={tierInfo.next?.name}
                    />
                  );
                })()}
              </div>
            )}

            {/* Achievement Unlocked */}
            {celebration.unlockedAchievement && (
              <div className="mt-3 p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-left">
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Achievement Unlocked!
                  </p>
                  <p className="text-xs font-bold text-[#002B5C]">
                    {celebration.unlockedAchievement}
                  </p>
                </div>
              </div>
            )}

            {/* Reference ID */}
            {celebration.referenceId && (
              <div className="mt-3 text-xs text-slate-500">
                Demo Reference ID:{' '}
                <code className="px-2 py-0.5 rounded bg-slate-100 font-mono font-bold text-[#002B5C]">
                  {celebration.referenceId}
                </code>
              </div>
            )}

            <button
              onClick={closeCelebration}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-[#002B5C] to-[#0866B2] text-white text-sm font-bold hover:opacity-95 active:scale-[0.99] transition-all shadow-sm"
            >
              Done
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
