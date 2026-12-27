import React, { useState } from 'react';
import {
  Award,
  Trophy,
  Gift,
  CheckCircle2,
  ShieldCheck,
  Info,
  X,
  PlusCircle,
} from 'lucide-react';
import { LEADERBOARD_AGENTS, REWARD_MARKETPLACE_ITEMS } from '../data/mockData';
import { RewardItem } from '../types';
import { useApp } from '../context/AppContext';

const VERIFIED_ACTIVITIES = [
  { label: 'Verified customer onboarding', points: 100 },
  { label: 'Eligible policy application', points: 500 },
  { label: 'Successful claims assistance milestone', points: 200 },
  { label: 'Training & certification completion', points: 150 },
  { label: 'Customer service achievement', points: 100 },
];

const CATEGORIES = [
  'All',
  'Electronics',
  'Smartwatches',
  'Gift Vouchers',
  'Shopping Vouchers',
  'Lifestyle',
  'Travel',
] as const;

export const RewardsPage: React.FC = () => {
  const { agentPoints, redeemAgentReward, addAgentActivityPoints } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [redeemTarget, setRedeemTarget] = useState<RewardItem | null>(null);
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
    const ok = redeemAgentReward(redeemTarget);
    if (ok) {
      setRewardHistory((prev) => [
        `Redeemed -${redeemTarget.points} pts • ${redeemTarget.title}`,
        ...prev,
      ]);
    }
    setRedeemTarget(null);
  };

  const handleSimulateActivity = (label: string, points: number) => {
    addAgentActivityPoints(points, label);
    setRewardHistory((prev) => [`Earned +${points} pts • ${label}`, ...prev]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-xs font-bold mb-2">
            <Award className="w-3.5 h-3.5" />
            Feature 05 • Ethical Agent Engagement Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
            QuestPartner – Earn While You Protect Lives.
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Rewarding advisors for verified customer education, suitability-first onboarding,
            claims support, and continuous certification.
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#002B5C] to-[#0866B2] text-white px-5 py-3.5 rounded-2xl shadow-sm self-start md:self-auto">
          <p className="text-[11px] text-sky-200 uppercase font-semibold">
            Demo Agent Point Balance
          </p>
          <p className="text-2xl font-extrabold">{agentPoints.toLocaleString()} pts</p>
        </div>
      </div>

      {/* Agent Performance + Quick Activity Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#002B5C]">
                Verified Activity Point System (Demo)
              </h2>
              <p className="text-xs text-slate-500">
                Click any verified milestone to simulate earning QuestPartner points.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {VERIFIED_ACTIVITIES.map((act) => (
              <button
                key={act.label}
                onClick={() => handleSimulateActivity(act.label, act.points)}
                className="p-3 rounded-2xl bg-[#F4F8FC] border border-slate-200/80 hover:border-[#0866B2] text-left transition-all flex items-center justify-between gap-2 group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#002B5C] truncate">{act.label}</p>
                  <p className="text-[11px] text-[#16A36A] font-semibold">+{act.points} pts</p>
                </div>
                <PlusCircle className="w-4 h-4 text-[#0866B2] shrink-0 group-hover:scale-110 transition-transform" />
              </button>
            ))}
          </div>

          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Recent Reward History
            </h3>
            <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar">
              {rewardHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="text-xs text-slate-700 py-1.5 px-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Leaderboard */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-[#002B5C]">Monthly Leaderboard</h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">Demo Cohort</span>
          </div>

          <div className="space-y-2.5">
            {LEADERBOARD_AGENTS.map((agent) => {
              const displayPoints = agent.isCurrentUser ? agentPoints : agent.points;
              return (
                <div
                  key={agent.rank}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 ${
                    agent.isCurrentUser
                      ? 'bg-[#F4F8FC] border-[#0866B2]'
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

      {/* Achievement Badges */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#16A36A]" />
          <span className="text-sm font-bold text-[#002B5C]">Unlocked Achievement Badges:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['Suitability First', 'Zero-Complaint Streak', 'ClaimCare Helper', 'IRDAI-Ready Learner'].map(
            (badge) => (
              <span
                key={badge}
                className="px-3 py-1 rounded-full bg-[#F4F8FC] border border-[#0866B2]/20 text-xs font-semibold text-[#002B5C] inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                {badge}
              </span>
            )
          )}
        </div>
      </div>

      {/* Marketplace */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#002B5C]">
              Illustrative Incentive Marketplace
            </h2>
            <p className="text-xs text-slate-500">
              Redeem demo points for electronics, vouchers, lifestyle, and travel rewards.
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#002B5C] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0866B2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className={`h-32 bg-gradient-to-br ${item.imageGradient} p-4 flex flex-col justify-between text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20">
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#002B5C]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <Gift className="w-7 h-7 text-white/90" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#002B5C]">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Point Price</p>
                  <p className="text-base font-extrabold text-[#0866B2]">
                    {item.points.toLocaleString()} pts
                  </p>
                </div>
                <button
                  onClick={() => setRedeemTarget(item)}
                  className="px-4 py-2 rounded-xl bg-[#002B5C] hover:bg-[#0866B2] text-white text-xs font-bold transition-colors"
                >
                  Redeem
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance & Suitability Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <span>
          <strong>Compliance & Ethics Guardrail:</strong> This reward programme is illustrative and
          subject to insurer compliance, internal incentive policies, and applicable regulations.
          Rewards must never encourage mis-selling, inappropriate claims, or unsuitable policy
          sales—customer suitability and service quality remain central.
        </span>
      </div>

      {/* Redemption Confirmation Modal */}
      {redeemTarget && (
        <div className="fixed inset-0 z-50 bg-[#002B5C]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setRedeemTarget(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-[#002B5C]">Confirm Demo Redemption</h3>
            <p className="text-sm text-slate-600 mt-2">
              Redeem <strong>{redeemTarget.title}</strong> for{' '}
              <strong className="text-[#0866B2]">{redeemTarget.points} QuestPartner points</strong>?
            </p>
            <div className="mt-4 p-3 rounded-xl bg-[#F4F8FC] text-xs text-slate-600">
              Current Balance: <strong>{agentPoints.toLocaleString()} pts</strong> → Remaining:{' '}
              <strong>
                {Math.max(0, agentPoints - redeemTarget.points).toLocaleString()} pts
              </strong>
            </div>
            <div className="mt-5 flex gap-2.5">
              <button
                onClick={() => setRedeemTarget(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRedeem}
                className="flex-1 py-2.5 rounded-xl bg-[#16A36A] text-white text-xs font-bold hover:opacity-95"
              >
                Confirm Redeem
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
