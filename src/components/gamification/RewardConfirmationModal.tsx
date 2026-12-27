import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { RewardItem } from '../../types';
import { RewardObject3D } from '../illustrations/VisualAssets';

interface RewardConfirmationModalProps {
  item: RewardItem | null;
  currentBalance: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const RewardConfirmationModal: React.FC<RewardConfirmationModalProps> = ({
  item,
  currentBalance,
  onCancel,
  onConfirm,
}) => {
  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 bg-[#002B5C]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative"
          >
            <button
              onClick={onCancel}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.imageGradient} flex items-center justify-center shrink-0`}
              >
                <RewardObject3D category={item.category} className="w-12 h-12" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase text-[#0866B2]">
                  {item.category}
                </span>
                <h3 className="text-lg font-extrabold text-[#002B5C]">{item.title}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              Confirm demo redemption for{' '}
              <strong className="text-[#0866B2]">{item.points.toLocaleString()} QuestPartner points</strong>?
            </p>

            <div className="mt-4 p-3.5 rounded-2xl bg-[#F4F8FC] border border-slate-200/80 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Current Balance</span>
                <span className="font-bold text-[#002B5C]">
                  {currentBalance.toLocaleString()} pts
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Points Required</span>
                <span className="font-bold text-rose-600">-{item.points.toLocaleString()} pts</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200">
                <span className="text-slate-600 font-semibold">Remaining Balance</span>
                <span className="font-extrabold text-[#16A36A]">
                  {Math.max(0, currentBalance - item.points).toLocaleString()} pts
                </span>
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              <button
                onClick={onCancel}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-2.5 rounded-xl bg-[#16A36A] text-white text-xs font-bold hover:opacity-95 active:scale-[0.98] transition-all"
              >
                Confirm Redeem
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
