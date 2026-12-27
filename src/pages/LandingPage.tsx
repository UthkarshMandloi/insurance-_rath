import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Smartphone, Sparkles } from 'lucide-react';
import { INCOME_JOURNEY_TIERS } from '../data/mockData';
import { PanoramicWorldHero } from '../components/world/PanoramicWorldHero';
import {
  ProtectionKingdomIsland,
  RewardsArenaIsland,
  SavingsValleyIsland,
  WealthHorizonIsland,
  WellnessIslandSVG,
} from '../components/world/FloatingIslandsSVG';

const ISLAND_CHAPTERS = [
  {
    id: 'protection',
    islandName: 'ISLAND 1 • PROTECTION KINGDOM',
    title: 'Quest AI – Your Personal Insurance Guide',
    purpose: 'Affordability-first protection tailored to your real monthly income and dependants.',
    mission: 'Example Quest: "Secure Your Family’s Future" (+250 XP)',
    benefits: [
      'Conversational advisor that never pushes expensive plans',
      'Side-by-side illustrative comparisons & plain-language terms',
    ],
    to: '/quest-ai',
    cta: 'Explore Quest AI',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    IslandArt: ProtectionKingdomIsland,
  },
  {
    id: 'savings',
    islandName: 'ISLAND 2 • SAVINGS VALLEY',
    title: 'TogetherShield – One Plan. Shared Protection.',
    purpose: 'A proposed shared protection innovation for couples and families under one shield.',
    mission: 'Example Quest: "Create Your Shared Protection Plan" (+200 XP)',
    benefits: [
      'Dual-member simulator with clear beneficiary rules',
      'Expandable family coverage concept as households grow',
    ],
    to: '/shared-insurance',
    cta: 'Launch Simulator',
    badgeColor: 'bg-amber-100 text-amber-800',
    IslandArt: SavingsValleyIsland,
  },
  {
    id: 'wealth',
    islandName: 'ISLAND 3 • WEALTH HORIZON',
    title: 'SecureVault – Your Data. Your Control.',
    purpose: 'Privacy-first Web3-inspired consent management and cryptographic document integrity.',
    mission: 'Example Quest: "Verify Your Digital Identity" (+150 XP)',
    benefits: [
      'Zero sensitive PII or Aadhaar stored on a public blockchain',
      'Instant document checksum verification & audit ledger',
    ],
    to: '/security',
    cta: 'Inspect SecureVault',
    badgeColor: 'bg-sky-100 text-[#002B5C]',
    IslandArt: WealthHorizonIsland,
  },
  {
    id: 'wellness',
    islandName: 'ISLAND 4 • WELLNESS ISLAND',
    title: 'ClaimCare AI – Claims Without Confusion.',
    purpose: 'Step-by-step guided claim preparation, checklists, and transparent milestone tracking.',
    mission: 'Example Quest: "Prepare a Claim Checklist" (+150 XP)',
    benefits: [
      'Tailored checklists for Health, Death, and Maturity claims',
      'Clear 5-stage tracking timeline with insurer-decision clarity',
    ],
    to: '/claims-ai',
    cta: 'Open ClaimCare AI',
    badgeColor: 'bg-pink-100 text-pink-800',
    IslandArt: WellnessIslandSVG,
  },
  {
    id: 'rewards',
    islandName: 'ISLAND 5 • REWARDS ARENA',
    title: 'QuestPartner – Earn While You Protect Lives.',
    purpose: 'Ethical, suitability-first rewards marketplace for agents and wellness milestones.',
    mission: 'Example Quest: "Unlock VIP Tier & Reward Chest" (+300 XP)',
    benefits: [
      'Bronze to Diamond tier progression with 3D badges',
      'Redeem demo points for electronics, vouchers & travel',
    ],
    to: '/rewards',
    cta: 'Enter Rewards Arena',
    badgeColor: 'bg-indigo-100 text-indigo-800',
    IslandArt: RewardsArenaIsland,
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

  const scrollToJourney = () => {
    document.getElementById('journey-preview')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 sm:space-y-20 pb-10">
      {/* PANORAMIC 3D FLOATING-WORLD HERO */}
      <PanoramicWorldHero onExploreJourney={scrollToJourney} />

      {/* TRAVEL THROUGH THE 5 ISLANDS BELOW THE HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-2">
            Journey Across All Five Regions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
            Five Islands. Five Financial Breakthroughs.
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Every island in the world connects directly to an interactive financial wellness
            capability.
          </p>
        </div>

        <div className="space-y-6">
          {ISLAND_CHAPTERS.map((chapter, idx) => {
            const IslandArt = chapter.IslandArt;
            const reversed = idx % 2 === 1;
            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-lg transition-shadow p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div
                  className={`lg:col-span-5 flex justify-center ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="bg-gradient-to-b from-[#087F79]/10 to-[#78C94A]/10 rounded-3xl p-4 sm:p-6 w-full flex justify-center border border-[#087F79]/10">
                    <IslandArt className="w-56 h-44 sm:w-64 sm:h-52 drop-shadow-md" />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${chapter.badgeColor}`}
                  >
                    {chapter.islandName}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#002B5C]">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{chapter.purpose}</p>

                  <div className="p-3 rounded-2xl bg-[#F4F8FC] border border-[#0866B2]/15 text-xs font-bold text-[#0866B2] inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    {chapter.mission}
                  </div>

                  <ul className="space-y-1.5">
                    {chapter.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-1">
                    <Link
                      to={chapter.to}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#087F79] to-[#27A65A] text-[#FFFDF9] text-sm font-bold hover:opacity-95 shadow-xs transition-all"
                    >
                      {chapter.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE INCOME-BASED JOURNEY PREVIEW */}
      <section id="journey-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <div className="bg-gradient-to-r from-[#087F79] via-[#27A65A] to-[#933FBA] rounded-3xl p-8 sm:p-12 text-center text-[#FFFDF9] shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Your Financial Journey Deserves More Than a Policy.
          </h2>
          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto mt-3">
            Explore Quest AI, simulate TogetherShield family cover, or inspect SecureVault in our
            interactive IdeationX prototype.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-7 py-3.5 rounded-2xl bg-[#FFFDF9] text-[#174E3D] font-bold text-sm hover:bg-[#F3C75B]/20 hover:text-white border border-white/40 shadow-md transition-all inline-flex items-center gap-2"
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
