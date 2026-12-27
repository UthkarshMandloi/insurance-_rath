import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Bot,
  FileCheck2,
  Lock,
  CheckCircle2,
  Circle,
  Trophy,
  PiggyBank,
  CalendarClock,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { INITIAL_ACTIVE_POLICIES } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const DashboardPage: React.FC = () => {
  const { userName, userPoints, missions, toggleMission, openLoginModal } = useApp();

  const completedCount = missions.filter((m) => m.completed).length;
  const baseScore = 68;
  const wellnessScore = Math.min(100, baseScore + completedCount * 8);

  // SVG progress ring calculation
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (wellnessScore / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#002B5C] via-[#0866B2] to-[#00A9E8] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5" />
            Demo Member: {userName}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back to Insurance रथ!</h1>
          <p className="text-sm text-sky-100 max-w-xl">
            Track your illustrative protection cover, emergency savings progress, and complete
            missions to grow your financial wellness score.
          </p>
        </div>

        <div className="flex items-center gap-5 bg-white/10 backdrop-blur-xs rounded-2xl p-4 border border-white/20 self-start md:self-auto">
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r={radius}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                stroke="#00A9E8"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold">{wellnessScore}</span>
              <span className="text-[10px] uppercase tracking-wider text-sky-200">Wellness</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-sky-200 font-semibold">Quest Points</p>
            <p className="text-2xl font-extrabold">{userPoints.toLocaleString()}</p>
            <button
              onClick={openLoginModal}
              className="text-xs font-semibold underline text-sky-100 hover:text-white"
            >
              Switch Demo Role
            </button>
          </div>
        </div>
      </div>

      {/* Quick Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Protection Overview</span>
            <ShieldCheck className="w-4 h-4 text-[#0866B2]" />
          </div>
          <p className="text-xl font-extrabold text-[#002B5C] mt-2">₹1.25 Cr (Demo)</p>
          <p className="text-xs text-[#16A36A] mt-1 font-medium">2 Active Illustrative Policies</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Savings Progress</span>
            <PiggyBank className="w-4 h-4 text-[#16A36A]" />
          </div>
          <p className="text-xl font-extrabold text-[#002B5C] mt-2">₹1,44,000 / ₹2L</p>
          <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-[#16A36A] rounded-full w-[72%]" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Upcoming Renewal</span>
            <CalendarClock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xl font-extrabold text-[#002B5C] mt-2">15 Jan 2027</p>
          <p className="text-xs text-slate-500 mt-1">LQ-DEMO-88421 • Auto-reminder on</p>
        </div>

        <Link
          to="/security"
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-[#0866B2] transition-colors block"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>SecureVault Status</span>
            <Lock className="w-4 h-4 text-[#16A36A]" />
          </div>
          <p className="text-xl font-extrabold text-[#16A36A] mt-2">Verified & Active</p>
          <p className="text-xs text-[#0866B2] mt-1 font-semibold">Inspect Ledger →</p>
        </Link>
      </div>

      {/* Missions + Active Policies */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Missions */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#0866B2]" />
              <h2 className="text-lg font-bold text-[#002B5C]">Financial Wellness Missions</h2>
            </div>
            <span className="text-xs font-bold text-[#16A36A]">
              {completedCount}/{missions.length} Completed
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Click any mission to toggle completion and watch your Wellness Score & Quest Points
            update live.
          </p>

          <div className="space-y-2.5">
            {missions.map((m) => (
              <button
                key={m.id}
                onClick={() => toggleMission(m.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  m.completed
                    ? 'bg-[#16A36A]/5 border-[#16A36A]/40'
                    : 'bg-[#F4F8FC] border-slate-200/80 hover:border-[#0866B2]'
                }`}
              >
                {m.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-sm font-bold ${
                        m.completed ? 'line-through text-slate-500' : 'text-[#002B5C]'
                      }`}
                    >
                      {m.title}
                    </p>
                    <span className="text-xs font-extrabold text-[#0866B2] shrink-0">
                      +{m.points} pts
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{m.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Demo Policies + Shortcuts */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[#002B5C]">Active Demo Policies</h2>
            <div className="space-y-3">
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
          </div>

          {/* Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/quest-ai"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#0866B2] transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#002B5C]">Quest AI</p>
                  <p className="text-xs text-slate-500">Review suitability</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/claims-ai"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#0866B2] transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#16A36A]/10 text-[#16A36A] flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#002B5C]">ClaimCare AI</p>
                  <p className="text-xs text-slate-500">Track or prepare claim</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#16A36A] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
