import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, CalendarClock } from 'lucide-react';
import { CUSTOMER_LEADERBOARD, INITIAL_ACTIVE_POLICIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { PlayerProfilePanel } from '../components/game/PlayerProfilePanel';
import { LifeQuestWorldMap } from '../components/game/LifeQuestWorldMap';
import { RPGQuestBoard } from '../components/game/RPGQuestBoard';
import { AchievementBadge } from '../components/gamification/AchievementBadge';
import { Leaderboard } from '../components/gamification/Leaderboard';
import {
  ClaimCareIllustration,
  QuestAIIllustration,
  SecureVaultIllustration,
} from '../components/illustrations/VisualAssets';

export const DashboardPage: React.FC = () => {
  const { userName, userPoints, missions, achievements, toggleMission } = useApp();

  const completedCount = missions.filter((m) => m.completed).length;
  const wellnessScore = Math.min(100, 68 + completedCount * 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* RPG Character & Player Profile Panel */}
      <PlayerProfilePanel
        name={userName}
        points={userPoints}
        completedQuests={completedCount}
        totalQuests={missions.length}
        wellnessScore={wellnessScore}
      />

      {/* THE LIFEQUEST WORLD – 5 Interconnected Regions */}
      <LifeQuestWorldMap />

      {/* RPG Quest Board + Community Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <RPGQuestBoard missions={missions} onToggleMission={toggleMission} />
        </div>
        <div className="lg:col-span-5">
          <Leaderboard entries={CUSTOMER_LEADERBOARD} currentUserXP={userPoints} />
        </div>
      </div>

      {/* Achievements */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0866B2]">
              Collectible Badges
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

      {/* Core Insurance Shortcuts & Active Demo Policies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#002B5C]">Active Demo Policies</h2>
            <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1">
              <CalendarClock className="w-4 h-4 text-amber-500" />
              Next Renewal: 15 Jan 2027
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <div className="text-xs text-slate-600 space-y-0.5">
                  <p>Cover: <strong>{pol.illustrativeCover}</strong></p>
                  <p>Sample: <strong>{pol.samplePremium}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-3">
          <Link
            to="/quest-ai"
            className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs transition-all flex items-center gap-3.5 group"
          >
            <QuestAIIllustration className="w-11 h-11 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-[#002B5C]">Quest AI Guide</p>
              <p className="text-xs text-slate-500 truncate">Review suitability & plans</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/claims-ai"
            className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs transition-all flex items-center gap-3.5 group"
          >
            <ClaimCareIllustration className="w-11 h-11 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-[#002B5C]">ClaimCare AI</p>
              <p className="text-xs text-slate-500 truncate">Track or prepare claim</p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#16A36A] group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/security"
            className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-[#0866B2] shadow-xs transition-all flex items-center gap-3.5 group"
          >
            <SecureVaultIllustration className="w-11 h-11 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-[#002B5C]">SecureVault</p>
              <p className="text-xs text-[#16A36A] font-semibold inline-flex items-center gap-1">
                <Lock className="w-3 h-3" /> Verified & Active
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-1 transition-transform" />
          </Link>
        </section>
      </div>
    </div>
  );
};
