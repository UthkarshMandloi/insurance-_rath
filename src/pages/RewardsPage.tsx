import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  CheckCircle2,
  Info,
  Sparkles,
  PlusCircle,
} from 'lucide-react';
import {
  LEADERBOARD_AGENTS,
  MEMBERSHIP_TIERS,
  REWARD_MARKETPLACE_ITEMS,
} from '../data/mockData';
import { RewardItem } from '../types';
import { useApp } from '../context/AppContext';
import { MembershipCard } from '../components/gamification/MembershipCard';
import { RewardProductCard } from '../components/gamification/RewardProductCard';
import { RewardConfirmationModal } from '../components/gamification/RewardConfirmationModal';
import { TierBadge3D, TrophyGiftIllustration } from '../components/illustrations/VisualAssets';

const UNLOCK_BONUSES = [
  { label: 'Birthday Bonus', points: 250, desc: 'Annual advisor celebration bonus' },
  { label: 'Customer Onboarding Bonus', points: 100, desc: 'Verified customer education & onboarding' },
  { label: 'Training Achievement', points: 150, desc: 'Completed suitability & compliance module' },
  { label: 'Customer Service Excellence', points: 200, desc: 'High post-onboarding satisfaction rating' },
  { label: 'Claims Assistance Milestone', points: 300, desc: 'Guided a family through ClaimCare AI' },
];

const CATEGORIES = [
  'All',
  'Smartwatches',
  'Electronics',
  'Smartphones',
  'Gift Vouchers',
  'Shopping Vouchers',
  'Lifestyle',
  'Travel',
] as const;

export const RewardsPage: React.FC = () => {
  const { agentPoints, redeemAgentReward, addAgentActivityPoints } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [redeemTarget, setRedeemTarget] = useState<RewardItem | null>(null);
  const [claimedBonuses, setClaimedBonuses] = useState<string[]>([]);
  const [rewardHistory, setRewardHistory] = useState<string[]>([
    'Earned +500 pts • Eligible policy application (Suitability Verified)',
    'Earned +200 pts • Claims assistance milestone (Demo)',
  ]);

  const filteredItems =
    selectedCategory === 'All'
      ? REWARD_MARKETPLACE_ITEMS
      : REWARD_MARKETPLACE_ITEMS.filter((i) => i.category === selectedCategory);

  const handleConfirmRedeem = () => {
    if (!redeemTarget) return;
    const refId = redeemAgentReward(redeemTarget);
    if (refId) {
      setRewardHistory((prev) => [
        `Redeemed -${redeemTarget.points} pts • ${redeemTarget.title} (${refId})`,
        ...prev,
      ]);
    }
    setRedeemTarget(null);
  };

  const handleClaimBonus = (label: string, points: number) => {
    addAgentActivityPoints(points, label);
    setClaimedBonuses((prev) => [...prev, label]);
    setRewardHistory((prev) => [`Earned +${points} pts • ${label}`, ...prev]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Top Agent Membership Card */}
      <MembershipCard
        name="QuestPartner Agent Portal"
        roleLabel="Rank #3 • Pune Central (Demo)"
        points={agentPoints}
        subtitle="Earn points for verified customer education, suitability-first onboarding, and claims support."
      />

      {/* VIP EXCLUSIVE AWARDS (Horizontally scrollable on mobile) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
              VIP Exclusive Awards
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002B5C]">
              Membership Tier Badges & Perks
            </h2>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline">
            Earn XP through verified service to unlock higher tiers
          </span>
        </div>

        <div className="flex md:grid md:grid-cols-5 gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory custom-scrollbar">
          {MEMBERSHIP_TIERS.map((tier) => {
            const unlocked = agentPoints >= tier.minXP;
            return (
              <div
                key={tier.id}
                className={`min-w-[210px] md:min-w-0 snap-start rounded-3xl p-4 border transition-all flex flex-col justify-between ${
                  unlocked
                    ? 'bg-white border-[#0866B2]/35 shadow-sm'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <TierBadge3D tier={tier.id} className="w-11 h-11" />
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        unlocked
                          ? 'bg-[#16A36A]/10 text-[#16A36A]'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {unlocked ? 'Unlocked' : `${tier.minXP} XP`}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#002B5C]">{tier.name}</h3>
                  <ul className="mt-2 space-y-1">
                    {tier.benefits.map((b) => (
                      <li key={b} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-[#16A36A] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* UNLOCK BONUS + MONTHLY LEADERBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Unlock Bonus */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#16A36A]">
                Unlock Bonus
              </p>
              <h2 className="text-lg font-extrabold text-[#002B5C]">
                Verified Activity Milestones (Demo)
              </h2>
            </div>
            <TrophyGiftIllustration className="w-12 h-12 shrink-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {UNLOCK_BONUSES.map((bonus) => {
              const claimed = claimedBonuses.includes(bonus.label);
              return (
                <motion.button
                  key={bonus.label}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleClaimBonus(bonus.label, bonus.points)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2.5 ${
                    claimed
                      ? 'bg-[#16A36A]/5 border-[#16A36A]/40'
                      : 'bg-[#F4F8FC] border-slate-200/80 hover:border-[#0866B2]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#002B5C] truncate">{bonus.label}</p>
                    <p className="text-[11px] text-slate-500 truncate">{bonus.desc}</p>
                    <p className="text-[11px] text-[#16A36A] font-extrabold mt-1 inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />+{bonus.points} XP
                    </p>
                  </div>
                  <PlusCircle className="w-5 h-5 text-[#0866B2] shrink-0" />
                </motion.button>
              );
            })}
          </div>

          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Reward & Redemption History
            </h3>
            <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar">
              {rewardHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="text-xs text-slate-700 py-2 px-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Agent Leaderboard */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-extrabold text-[#002B5C]">Agent Leaderboard</h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">Monthly Demo</span>
          </div>

          <div className="space-y-2.5">
            {LEADERBOARD_AGENTS.map((agent) => {
              const displayPoints = agent.isCurrentUser ? agentPoints : agent.points;
              return (
                <div
                  key={agent.rank}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                    agent.isCurrentUser
                      ? 'bg-[#F4F8FC] border-[#0866B2] shadow-xs'
                      : 'bg-white border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        agent.rank === 1
                          ? 'bg-amber-100 text-amber-700'
                          : agent.isCurrentUser
                          ? 'bg-[#0866B2] text-white'
                          : 'bg-slate-100 text-[#002B5C]'
                      }`}
                    >
                      #{agent.rank}
                    </div>
                    <TierBadge3D tier={agent.tier} className="w-7 h-7 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#002B5C] truncate">{agent.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {agent.region} • {agent.badge}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold text-[#0866B2]">
                      {displayPoints.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-slate-400">pts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* REWARDS MARKETPLACE */}
      <section className="space-y-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
            Rewards Marketplace
          </p>
          <h2 className="text-xl font-extrabold text-[#002B5C]">
            Illustrative Incentive Catalog
          </h2>
          <p className="text-xs text-slate-500">
            Redeem demo points for smartwatches, headphones, smartphones, vouchers, and travel.
          </p>
        </div>

        {/* Category Pills (horizontally scrollable on mobile) */}
        <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#002B5C] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0866B2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <RewardProductCard
              key={item.id}
              item={item}
              canAfford={agentPoints >= item.points}
              onRedeem={setRedeemTarget}
            />
          ))}
        </div>
      </section>

      {/* Compliance & Ethics Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <span>
          <strong>Compliance & Ethics Guardrail:</strong> This reward programme is illustrative and
          subject to insurer compliance, internal incentive policies, and applicable regulations.
          Rewards must never encourage mis-selling, inappropriate claims, or unsuitable policy
          sales—customer suitability and service quality remain central.
        </span>
      </div>

      {/* Confirmation Modal */}
      <RewardConfirmationModal
        item={redeemTarget}
        currentBalance={agentPoints}
        onCancel={() => setRedeemTarget(null)}
        onConfirm={handleConfirmRedeem}
      />
    </div>
  );
};
