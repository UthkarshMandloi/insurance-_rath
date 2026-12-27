import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  Lock,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
import {
  CUSTOMER_LEADERBOARD,
  INITIAL_ACTIVE_POLICIES,
} from '../data/mockData';
import { useApp } from '../context/AppContext';
import { MembershipCard } from '../components/gamification/MembershipCard';
import { AchievementBadge } from '../components/gamification/AchievementBadge';
import { Leaderboard } from '../components/gamification/Leaderboard';
import {
  ClaimCareIllustration,
  QuestAIIllustration,
  SecureVaultIllustration,
  ShieldAuraIllustration,
  TogetherShieldIllustration,
  TrophyGiftIllustration,
} from '../components/illustrations/VisualAssets';

export const DashboardPage: React.FC = () => {
  const { userName, userPoints, missions, achievements, toggleMission } = useApp();

  const completedCount = missions.filter((m) => m.completed).length;

  const journeyTracks = [
    { label: 'Insurance Protection', pct: 85, color: 'from-[#002B5C] to-[#0866B2]' },
    { label: 'Savings Goals', pct: missions.find((m) => m.category === 'Savings')?.completed ? 88 : 72, color: 'from-[#16A36A] to-[#0D9488]' },
    { label: 'Financial Education', pct: missions.find((m) => m.category === 'Learning')?.completed ? 90 : 55, color: 'from-[#0866B2] to-[#00A9E8]' },
    { label: 'Wellness Activities', pct: 78, color: 'from-[#00A9E8] to-[#16A36A]' },
    { label: 'Family Protection', pct: missions.find((m) => m.category === 'Family')?.completed ? 95 : 70, color: 'from-[#002B5C] to-[#00A9E8]' },
  ];

  const getQuestArt = (category: string) => {
    switch (category) {
      case 'Protection':
        return <ShieldAuraIllustration className="w-11 h-11 shrink-0" />;
      case 'Family':
        return <TogetherShieldIllustration className="w-11 h-11 shrink-0" />;
      case 'Learning':
        return <QuestAIIllustration className="w-11 h-11 shrink-0" />;
      case 'Security':
        return <SecureVaultIllustration className="w-11 h-11 shrink-0" />;
      default:
        return <TrophyGiftIllustration className="w-11 h-11 shrink-0" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Top Premium Membership Card */}
      <MembershipCard
        name={userName}
        roleLabel="Policyholder Member"
        points={userPoints}
        subtitle="Welcome back! Complete Daily Quests to level up your tier and unlock rewards."
      />

      {/* Quick Ecosystem Shortcuts & Status */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/quest-ai"
          className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <QuestAIIllustration className="w-12 h-12 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#002B5C]">Quest AI Guide</p>
            <p className="text-xs text-slate-500 truncate">Review suitability & plans</p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/claims-ai"
          className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <ClaimCareIllustration className="w-12 h-12 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#002B5C]">ClaimCare AI</p>
            <p className="text-xs text-slate-500 truncate">Track or prepare claim</p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#16A36A] group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/security"
          className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <SecureVaultIllustration className="w-12 h-12 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#002B5C]">SecureVault</p>
            <p className="text-xs text-[#16A36A] font-semibold inline-flex items-center gap-1">
              <Lock className="w-3 h-3" /> Verified & Active
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* MY FINANCIAL JOURNEY */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
              My Financial Journey
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002B5C]">
              360° Wellness Progress
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 text-amber-500" />
            Next Renewal: 15 Jan 2027 (Demo)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {journeyTracks.map((track) => (
            <div
              key={track.label}
              className="p-4 rounded-2xl bg-[#F4F8FC] border border-slate-200/70 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#002B5C]">{track.label}</span>
                <span className="text-xs font-extrabold text-[#0866B2]">{track.pct}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${track.pct}%` }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${track.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DAILY QUESTS + LEADERBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* DAILY QUESTS */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
                Daily Quests
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#002B5C]">
                Complete Tasks & Earn XP
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-xs font-bold">
              {completedCount}/{missions.length} Done
            </span>
          </div>

          <div className="space-y-3">
            {missions.map((m) => (
              <motion.div
                key={m.id}
                layout
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  m.completed
                    ? 'bg-[#16A36A]/5 border-[#16A36A]/35'
                    : 'bg-[#F4F8FC] border-slate-200/80 hover:border-[#0866B2]/50'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  {getQuestArt(m.category)}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0866B2]">
                        {m.category}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#16A36A]">
                        <Sparkles className="w-3 h-3" />+{m.points} XP
                      </span>
                    </div>
                    <h3
                      className={`text-sm font-bold mt-0.5 ${
                        m.completed ? 'line-through text-slate-500' : 'text-[#002B5C]'
                      }`}
                    >
                      {m.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{m.description}</p>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleMission(m.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 inline-flex items-center justify-center gap-1.5 transition-colors w-full sm:w-auto ${
                    m.completed
                      ? 'bg-[#16A36A] text-white'
                      : 'bg-[#002B5C] hover:bg-[#0866B2] text-white shadow-xs'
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

        {/* LEADERBOARD */}
        <div className="lg:col-span-5">
          <Leaderboard entries={CUSTOMER_LEADERBOARD} currentUserXP={userPoints} />
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
              Milestones & Badges
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#002B5C]">
              Your Achievements ({achievements.filter((a) => a.unlocked).length}/{achievements.length})
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((ach) => (
            <AchievementBadge key={ach.id} achievement={ach} />
          ))}
        </div>
      </section>

      {/* ACTIVE DEMO POLICIES */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <h2 className="text-lg font-extrabold text-[#002B5C]">Active Demo Policies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INITIAL_ACTIVE_POLICIES.map((pol) => (
            <div
              key={pol.id}
              className="p-4 rounded-2xl bg-[#F4F8FC] border border-slate-200/80 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#0866B2]">
                  {pol.policyNumber}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    pol.status === 'Active'
                      ? 'bg-[#16A36A]/15 text-[#16A36A]'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {pol.status}
                </span>
              </div>
              <p className="text-sm font-bold text-[#002B5C]">{pol.name}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-600">
                <span>Cover: <strong>{pol.illustrativeCover}</strong></span>
                <span>Sample: <strong>{pol.samplePremium}</strong></span>
                <span>Renewal: <strong>{pol.nextRenewal}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
