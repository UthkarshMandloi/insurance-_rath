import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Swords } from 'lucide-react';
import { QuestType, UserMission } from '../../types';
import {
  QuestAIIllustration,
  SecureVaultIllustration,
  ShieldAuraIllustration,
  TogetherShieldIllustration,
  TrophyGiftIllustration,
} from '../illustrations/VisualAssets';

interface RPGQuestBoardProps {
  missions: UserMission[];
  onToggleMission: (id: string) => void;
}

const QUEST_TYPE_STYLES: Record<QuestType, string> = {
  'MAIN QUEST': 'bg-[#174E3D] text-[#F3C75B] border-[#F3C75B]/40',
  'FAMILY QUEST': 'bg-[#087F79] text-[#FFFDF9] border-[#78C94A]/40',
  'SPECIAL QUEST': 'bg-[#933FBA] text-[#FFFDF9] border-[#D66ACB]/40',
  'SIDE QUEST': 'bg-[#27A65A] text-[#FFFDF9] border-[#78C94A]/40',
  'DAILY QUEST': 'bg-[#F3C75B]/25 text-[#174E3D] border-[#F3C75B]',
};

export const RPGQuestBoard: React.FC<RPGQuestBoardProps> = ({ missions, onToggleMission }) => {
  const completedCount = missions.filter((m) => m.completed).length;

  const getQuestArt = (category: string) => {
    switch (category) {
      case 'Protection':
        return <ShieldAuraIllustration className="w-12 h-12 shrink-0" />;
      case 'Family':
        return <TogetherShieldIllustration className="w-12 h-12 shrink-0" />;
      case 'Learning':
        return <QuestAIIllustration className="w-12 h-12 shrink-0" />;
      case 'Security':
        return <SecureVaultIllustration className="w-12 h-12 shrink-0" />;
      default:
        return <TrophyGiftIllustration className="w-12 h-12 shrink-0" />;
    }
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#002B5C] text-[#FACC15] flex items-center justify-center">
            <Swords className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0866B2]">
              Adventure Mission Board
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002B5C]">
              Active Quests
            </h2>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-xs font-bold">
          {completedCount}/{missions.length} Completed
        </span>
      </div>

      <div className="space-y-3">
        {missions.map((m) => (
          <motion.div
            key={m.id}
            layout
            whileHover={{ y: -2 }}
            className={`p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              m.completed
                ? 'bg-[#16A36A]/5 border-[#16A36A]/35'
                : 'bg-[#F4F8FC] border-slate-200/80 hover:border-[#0866B2]/60'
            }`}
          >
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              {getQuestArt(m.category)}
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider border ${
                      QUEST_TYPE_STYLES[m.questType]
                    }`}
                  >
                    {m.questType}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">
                    Difficulty: {m.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#16A36A]">
                    <Sparkles className="w-3 h-3" />+{m.points} XP
                  </span>
                </div>

                <h3
                  className={`text-sm font-extrabold ${
                    m.completed ? 'line-through text-slate-500' : 'text-[#002B5C]'
                  }`}
                >
                  {m.title}
                </h3>
                <p className="text-xs text-slate-600">{m.description}</p>

                {/* Quest Progress Bar */}
                <div className="w-full max-w-xs h-1.5 rounded-full bg-slate-200/80 overflow-hidden pt-0">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      m.completed ? 'w-full bg-[#16A36A]' : 'w-1/4 bg-[#0866B2]'
                    }`}
                  />
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onToggleMission(m.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold shrink-0 inline-flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto ${
                m.completed
                  ? 'bg-[#27A65A] text-[#FFFDF9]'
                  : 'bg-gradient-to-r from-[#087F79] to-[#27A65A] hover:opacity-95 text-[#FFFDF9] shadow-sm'
              }`}
            >
              {m.completed ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Completed
                </>
              ) : (
                m.actionLabel
              )}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
