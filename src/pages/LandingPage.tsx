import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  PiggyBank,
  TrendingUp,
  HeartPulse,
  Trophy,
  Lock,
  Users,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Smartphone,
  Info,
} from 'lucide-react';
import { INCOME_JOURNEY_TIERS } from '../data/mockData';
import {
  ClaimCareIllustration,
  QuestAIIllustration,
  SecureVaultIllustration,
  ShieldAuraIllustration,
  TogetherShieldIllustration,
  TrophyGiftIllustration,
} from '../components/illustrations/VisualAssets';
import { LifeQuestWorldMap } from '../components/game/LifeQuestWorldMap';

const PILLARS = [
  {
    code: 'PROTECT',
    title: 'Intelligent Insurance',
    desc: 'Right-sized term, health, and family protection adapted to your real income.',
    icon: ShieldCheck,
    color: 'from-[#002B5C] to-[#0866B2]',
  },
  {
    code: 'SAVE',
    title: 'Income-Adaptive Savings',
    desc: 'Flexible emergency and milestone buckets that scale smoothly with your earnings.',
    icon: PiggyBank,
    color: 'from-[#0866B2] to-[#00A9E8]',
  },
  {
    code: 'GROW',
    title: 'Financial Growth',
    desc: 'Disciplined long-term wealth building aligned with your family goals.',
    icon: TrendingUp,
    color: 'from-[#002B5C] to-[#00A9E8]',
  },
  {
    code: 'LIVE',
    title: 'Wellness Engagement',
    desc: 'Daily health habits and financial literacy missions that strengthen your score.',
    icon: HeartPulse,
    color: 'from-[#16A36A] to-[#0D9488]',
  },
  {
    code: 'PLAY & EARN',
    title: 'Rewards Ecosystem',
    desc: 'Earn Quest Points for verified financial & wellness milestones.',
    icon: Trophy,
    color: 'from-[#0866B2] to-[#16A36A]',
  },
];

const BREAKTHROUGH_FEATURES = [
  {
    id: 'quest-ai',
    badge: 'Feature 01 • Conversational Advisory',
    title: 'Quest AI – Your Personal Insurance Guide',
    desc: 'Friendly AI advisor that prioritizes affordability, explains policy terms simply, and compares illustrative options without pushing expensive plans.',
    to: '/quest-ai',
    illustration: QuestAIIllustration,
    cta: 'Chat with Quest AI',
  },
  {
    id: 'secure-vault',
    badge: 'Feature 02 • Web3 Consent & Integrity',
    title: 'Insurance रथ SecureVault – Your Data. Your Control.',
    desc: 'Encrypted off-chain document storage paired with simulated blockchain hashes for tamper-evident verification and granular consent control.',
    to: '/security',
    illustration: SecureVaultIllustration,
    cta: 'Inspect SecureVault',
  },
  {
    id: 'claimcare-ai',
    badge: 'Feature 03 • Guided Claims Support',
    title: 'ClaimCare AI – Claims Without Confusion.',
    desc: 'Step-by-step claim preparation, document checklists, and transparent status tracking—helping families navigate claims with clarity.',
    to: '/claims-ai',
    illustration: ClaimCareIllustration,
    cta: 'Try Claims Assistant',
  },
  {
    id: 'togethershield',
    badge: 'Feature 04 • Proposed Product Innovation',
    title: 'TogetherShield – One Plan. Shared Protection.',
    desc: 'Dual-member shared protection concept for couples and families, with clear beneficiary rules and interactive payout simulation.',
    to: '/shared-insurance',
    illustration: TogetherShieldIllustration,
    cta: 'Launch Simulator',
  },
  {
    id: 'questpartner',
    badge: 'Feature 05 • Ethical Agent Engagement',
    title: 'QuestPartner – Earn While You Protect Lives.',
    desc: 'Compliance-first agent rewards for verified onboarding, claims help, and training—keeping customer suitability at the center.',
    to: '/rewards',
    illustration: TrophyGiftIllustration,
    cta: 'View Agent Portal',
  },
];

const DIFFERENTIATORS = [
  'Insurance recommendations adapted to real earning capacity and dependants.',
  'Web3-inspired privacy, consent tokens, and cryptographic document integrity.',
  'AI-guided insurance claims preparation and transparent milestone tracking.',
  'Shared protection concepts designed for modern couples and families.',
  'Reward-driven, suitability-first insurance agent engagement.',
];

export const LandingPage: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<string>(INCOME_JOURNEY_TIERS[1].id);
  const navigate = useNavigate();

  const selectedTier =
    INCOME_JOURNEY_TIERS.find((t) => t.id === selectedTierId) || INCOME_JOURNEY_TIERS[1];

  return (
    <div className="space-y-20 pb-10">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F8FC] to-[#F4F8FC] pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0866B2]/10 border border-[#0866B2]/20 text-[#0866B2] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#00A9E8]" />
                Proposed for SBI Life IdeationX • Conceptual Prototype
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#002B5C] tracking-tight leading-[1.1]">
                Insurance That Moves With Your Life.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Protect your loved ones, grow your financial future, and earn rewards through one
                intelligent financial wellness ecosystem.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => navigate('/quest-ai')}
                  className="px-6 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-[#002B5C] to-[#0866B2] hover:opacity-95 shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
                >
                  Explore Insurance रथ
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-3.5 rounded-2xl font-semibold text-[#002B5C] bg-white border border-slate-200 hover:border-[#0866B2]/40 hover:bg-slate-50 shadow-xs transition-all inline-flex items-center justify-center gap-2"
                >
                  Experience Demo
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                  Affordability-first AI guidance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                  Web3 consent & auditability
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                  Explore all 5 innovations in 2 mins
                </span>
              </div>
            </motion.div>

            {/* Hero Illustration: Smartphone Dashboard + Floating Protection/Family/Security/Reward Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 relative flex justify-center"
            >
              <div className="relative w-full max-w-md mx-auto py-4">
                {/* Soft background glow */}
                <div className="absolute inset-4 bg-gradient-to-tr from-[#0866B2]/15 via-[#00A9E8]/15 to-[#16A36A]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Smartphone Frame */}
                <div className="relative mx-auto w-[275px] sm:w-[300px] bg-[#002B5C] rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-800/30">
                  <div className="bg-[#F4F8FC] rounded-[2rem] overflow-hidden p-4 space-y-3.5">
                    {/* Phone Top Bar */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          Insurance रथ
                        </p>
                        <p className="text-sm font-bold text-[#002B5C]">Hi, Aarav</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#16A36A]/15 text-[#16A36A] text-[10px] font-bold">
                        Score 82/100
                      </span>
                    </div>

                    {/* Mini Wellness Ring Card */}
                    <div className="bg-gradient-to-br from-[#002B5C] to-[#0866B2] rounded-2xl p-3.5 text-white flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-sky-200">Active Protection</p>
                        <p className="text-lg font-extrabold">₹75 Lakh</p>
                        <p className="text-[10px] text-sky-100/80 mt-0.5">
                          Illustrative Demo Cover
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-full border-4 border-[#00A9E8] border-t-white flex items-center justify-center text-xs font-bold">
                        82%
                      </div>
                    </div>

                    {/* Mini Family Protection */}
                    <div className="bg-white rounded-xl p-3 border border-slate-200/80 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#00A9E8]/15 text-[#0866B2] flex items-center justify-center shrink-0">
                        <Users className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#002B5C] truncate">
                          TogetherShield Active
                        </p>
                        <p className="text-[10px] text-slate-500">2 Members • Shared Cover</p>
                      </div>
                    </div>

                    {/* Mini Missions & Points */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                        <p className="text-[10px] text-slate-500">Quest Points</p>
                        <p className="text-sm font-extrabold text-[#0866B2]">1,450 pts</p>
                      </div>
                      <div className="bg-white rounded-xl p-2.5 border border-slate-200/80">
                        <p className="text-[10px] text-slate-500">SecureVault</p>
                        <p className="text-sm font-extrabold text-[#16A36A] inline-flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Verified
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Element: Family Protection */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -left-4 top-12 bg-white rounded-2xl p-3 shadow-lg border border-slate-100 items-center gap-2.5 max-w-[190px]"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center shrink-0">
                    <ShieldAuraIllustration className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#002B5C]">Family Shield</p>
                    <p className="text-[10px] text-slate-500">Couple & Parents Cover</p>
                  </div>
                </motion.div>

                {/* Floating Element: Web3 Security */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -right-2 top-24 bg-white rounded-2xl p-3 shadow-lg border border-slate-100 items-center gap-2.5 max-w-[185px]"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#16A36A]/10 text-[#16A36A] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#002B5C]">Consent Verified</p>
                    <p className="text-[10px] text-slate-500">SHA-256 Hash Anchored</p>
                  </div>
                </motion.div>

                {/* Floating Element: Rewards */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -right-2 bottom-10 bg-white rounded-2xl p-3 shadow-lg border border-slate-100 items-center gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#002B5C]">+150 Quest Pts</p>
                    <p className="text-[10px] text-slate-500">Wellness Goal Met</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FIVE PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0866B2] mb-2">
            The 360° Wellness Architecture
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
            Five Pillars of Financial Protection & Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pillar.color} text-white flex items-center justify-center mb-4 shadow-xs`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-extrabold tracking-wider text-[#0866B2]">
                  {pillar.code}
                </span>
                <h3 className="text-base font-bold text-[#002B5C] mt-0.5">{pillar.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed flex-1">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE INCOME-BASED JOURNEY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0866B2] mb-2">
              <Smartphone className="w-4 h-4" />
              Interactive Journey Preview
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              Tell us your monthly income and discover your financial journey.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Select an income band below to preview how Insurance रथ adapts protection, savings,
              and wellness milestones to your earning capacity.
            </p>
          </div>

          {/* Income Selector Buttons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            {INCOME_JOURNEY_TIERS.map((tier) => {
              const active = tier.id === selectedTier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                    active
                      ? 'border-[#0866B2] bg-[#F4F8FC] shadow-xs'
                      : 'border-slate-200 hover:border-[#0866B2]/40 bg-white'
                  }`}
                >
                  <p className="text-[11px] font-semibold text-slate-500">Monthly Income</p>
                  <p className="text-sm sm:text-base font-bold text-[#002B5C] mt-0.5">
                    {tier.label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Recommended Journey Output */}
          <div className="mt-6 bg-gradient-to-br from-[#002B5C] to-[#0866B2] rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/15">
              <div>
                <span className="text-xs font-semibold text-sky-200 uppercase tracking-wider">
                  Illustrative Journey • {selectedTier.monthlyRange}
                </span>
                <h3 className="text-xl font-bold mt-1">{selectedTier.recommendedFocus}</h3>
              </div>
              <Link
                to="/quest-ai"
                className="px-4 py-2.5 rounded-xl bg-white text-[#002B5C] text-sm font-bold hover:bg-sky-50 transition-colors inline-flex items-center gap-1.5 self-start md:self-auto shrink-0"
              >
                Personalize with Quest AI
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
              <div className="bg-white/10 rounded-xl p-3.5">
                <p className="text-[11px] text-sky-200 font-semibold">Suggested Cover</p>
                <p className="text-sm font-bold mt-1">{selectedTier.suggestedCover}</p>
                <p className="text-xs text-sky-100/80 mt-1">{selectedTier.pillars.protect}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3.5">
                <p className="text-[11px] text-sky-200 font-semibold">Sample Allocation</p>
                <p className="text-sm font-bold mt-1">{selectedTier.monthlyAllocation}</p>
                <p className="text-xs text-sky-100/80 mt-1">{selectedTier.pillars.save}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3.5">
                <p className="text-[11px] text-sky-200 font-semibold">Savings & Growth</p>
                <p className="text-sm font-bold mt-1">{selectedTier.savingsGoal}</p>
                <p className="text-xs text-sky-100/80 mt-1">{selectedTier.pillars.grow}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3.5">
                <p className="text-[11px] text-sky-200 font-semibold">Gamified Milestone</p>
                <p className="text-sm font-bold mt-1 text-[#00A9E8]">
                  {selectedTier.pillars.rewardPoints}
                </p>
                <p className="text-xs text-sky-100/80 mt-1">Earn as you build healthy habits</p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs text-sky-100/85 bg-black/15 rounded-xl p-3">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#00A9E8]" />
              <span>
                <strong>Illustrative Only:</strong> These figures are sample educational projections,
                not actual insurance quotations. Final suitability, eligibility, and premiums depend
                on the insurer’s official underwriting assessment.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* THE LIFEQUEST WORLD PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LifeQuestWorldMap />
      </section>

      {/* FIVE BREAKTHROUGH FEATURES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0866B2] mb-2">
              Interactive Product Showcase
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              Five Breakthrough Innovations
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Every feature below is a working interactive module. Click any card to test the
            experience in under 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BREAKTHROUGH_FEATURES.map((feat) => {
            const Illustration = feat.illustration;
            return (
              <Link
                key={feat.id}
                to={feat.to}
                className="group bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-[#0866B2]/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <Illustration className="w-14 h-14 group-hover:scale-105 transition-transform" />
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {feat.badge.split('•')[0]}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#002B5C] group-hover:text-[#0866B2] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{feat.desc}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#0866B2]">
                  <span>{feat.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* WHY INSURANCE RATH IS DIFFERENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#16A36A]">
              Designed for Trust & Clarity
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              Why Insurance रथ Is Different
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional insurance feels complex, reactive, and transactional. Insurance रथ
              reimagines the entire lifecycle around affordability, transparency, and ongoing
              financial wellness.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {DIFFERENTIATORS.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F4F8FC] border border-slate-200/60"
              >
                <div className="w-7 h-7 rounded-lg bg-[#002B5C] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </div>
                <p className="text-sm font-medium text-[#002B5C] pt-0.5">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#002B5C] via-[#0866B2] to-[#00A9E8] rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Your Financial Journey Deserves More Than a Policy.
          </h2>
          <p className="text-sm sm:text-base text-sky-100 max-w-xl mx-auto mt-3">
            Explore Quest AI, simulate TogetherShield family cover, or inspect SecureVault in our
            interactive IdeationX prototype.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-7 py-3.5 rounded-2xl bg-white text-[#002B5C] font-bold text-sm hover:bg-sky-50 shadow-md transition-all inline-flex items-center gap-2"
            >
              Start Your Insurance रथ
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
