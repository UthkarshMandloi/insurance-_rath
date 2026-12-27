import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Lock,
  Award,
  Calculator,
  CreditCard,
  Download,
  Search,
  UserCheck,
  Phone,
  BookOpen,
  ChevronDown,
  X,
  Info,
  Compass,
} from 'lucide-react';
import {
  DEMO_TESTIMONIALS,
  FAQ_ITEMS,
  INSURANCE_SOLUTIONS,
  KNOWLEDGE_ARTICLES,
  KnowledgeArticle,
} from '../data/insuranceContent';
import { MEMBERSHIP_TIERS } from '../data/mockData';
import {
  ClaimCareIllustration,
  QuestAIIllustration,
  SecureVaultIllustration,
  TierBadge3D,
  TogetherShieldIllustration,
  TrophyGiftIllustration,
} from '../components/illustrations/VisualAssets';
import { useApp } from '../context/AppContext';

const INNOVATION_TABS = [
  {
    id: 'quest-ai',
    name: 'Quest AI',
    tagline: 'Affordability-First Personal Insurance Guide',
    summary:
      'Collects age, monthly income, occupation, dependants, and liabilities to suggest illustrative protection categories without pushing expensive plans.',
    highlights: [
      'Explains Sum Insured, Waiting Periods, and Exclusions in plain language',
      'Side-by-side illustrative plan comparison modal',
    ],
    to: '/quest-ai',
    cta: 'Launch Quest AI',
    Art: QuestAIIllustration,
  },
  {
    id: 'secure-vault',
    name: 'SecureVault',
    tagline: 'Privacy-First Consent & Document Integrity',
    summary:
      'Demonstrates encrypted off-chain document storage paired with simulated cryptographic checksums and granular partner consent toggles.',
    highlights: [
      'Zero sensitive PII, Aadhaar, or medical records stored on public chains',
      'Verifiable audit log of consent and document checksums',
    ],
    to: '/security',
    cta: 'Inspect SecureVault',
    Art: SecureVaultIllustration,
  },
  {
    id: 'claimcare',
    name: 'ClaimCare AI',
    tagline: 'Guided Claims Preparation & Tracking',
    summary:
      'Helps policyholders and nominees prepare complete claim packets for Health, Death, or Maturity claims and track simulated stages transparently.',
    highlights: [
      'Dynamic document checklists tailored to claim category',
      '5-stage timeline (actual claim decisions remain with the insurer)',
    ],
    to: '/claims-ai',
    cta: 'Open ClaimCare AI',
    Art: ClaimCareIllustration,
  },
  {
    id: 'togethershield',
    name: 'TogetherShield',
    tagline: 'Proposed Shared Couple & Family Protection',
    summary:
      'Conceptual dual-member arrangement allowing couples and eligible family members to coordinate coverage under one transparent shield.',
    highlights: [
      'Interactive Member 1 & Member 2 covered-event simulator',
      'Clearly explains that benefit recipients depend on policy wording',
    ],
    to: '/shared-insurance',
    cta: 'Try Simulator',
    Art: TogetherShieldIllustration,
  },
  {
    id: 'questpartner',
    name: 'QuestPartner',
    tagline: 'Suitability-First Agent Engagement',
    summary:
      'Illustrative advisor rewards portal linking points to verified customer education, claims assistance, and certification—never mis-selling.',
    highlights: [
      'Monthly leaderboard, verified activity milestones & compliance guardrails',
      'Illustrative rewards marketplace with demo point redemption',
    ],
    to: '/rewards',
    cta: 'View Agent Portal',
    Art: TrophyGiftIllustration,
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  // Hero Discovery Form State
  const [heroAge, setHeroAge] = useState('26–35 yrs');
  const [heroIncome, setHeroIncome] = useState('₹50,000–₹1,00,000');
  const [heroCover, setHeroCover] = useState('₹1 Crore');
  const [heroFamily, setHeroFamily] = useState('Spouse & Parents');

  // Product Tabs & Innovation Tabs
  const [selectedSolutionId, setSelectedSolutionId] = useState(INSURANCE_SOLUTIONS[0].id);
  const [selectedInnovationId, setSelectedInnovationId] = useState(INNOVATION_TABS[0].id);

  // Coverage Calculator State
  const [calcAge, setCalcAge] = useState(30);
  const [calcIncome, setCalcIncome] = useState(60000);
  const [calcDependants, setCalcDependants] = useState(2);
  const [calcExisting, setCalcExisting] = useState(1500000);
  const [calcLiability, setCalcLiability] = useState(1000000);

  // Modals & Accordion
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  const [serviceModal, setServiceModal] = useState<{ title: string; desc: string } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedSolution =
    INSURANCE_SOLUTIONS.find((s) => s.id === selectedSolutionId) || INSURANCE_SOLUTIONS[0];
  const selectedInnovation =
    INNOVATION_TABS.find((t) => t.id === selectedInnovationId) || INNOVATION_TABS[0];
  const InnovationArt = selectedInnovation.Art;

  // Illustrative Coverage Calculation
  const annualIncome = calcIncome * 12;
  const multiplier = calcAge < 35 ? 15 : calcAge < 45 ? 12 : 10;
  const grossNeed = annualIncome * multiplier + calcLiability + calcDependants * 500000;
  const netRecommendedCover = Math.max(2500000, grossNeed - calcExisting);

  const formatINR = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Crore`;
    return `₹${Math.round(val / 100000)} Lakh`;
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      'Discovery Profile Ready',
      `${heroAge} • ${heroIncome} • Target ${heroCover} (${heroFamily})`,
      'info'
    );
    navigate('/quest-ai');
  };

  return (
    <div className="bg-[#FFFDF9]">
      {/* 1. COMPACT EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#174E3D] text-[#FFFDF9]">
        <div className="absolute inset-0">
          <img
            src="/assets/hero-family.jpg"
            alt="Smiling Indian family in a sunlit living room"
            className="w-full h-full object-cover object-center opacity-50 sm:opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#174E3D]/95 via-[#174E3D]/85 to-[#087F79]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[11px] font-bold text-[#F3C75B]">
                Proposed for SBI Life IdeationX • Conceptual Financial Wellness Prototype
              </div>

              <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-extrabold tracking-tight leading-[1.15]">
                Your Family’s Future Deserves More Than Protection.
              </h1>

              <p className="text-[13px] sm:text-[15px] text-white/90 max-w-xl leading-relaxed">
                Discover a smarter way to secure your loved ones, build financial confidence, and
                make every step toward long-term financial wellness transparent and rewarding.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#coverage-calculator"
                  className="px-5 py-2.5 rounded-lg font-extrabold text-[13px] text-[#174E3D] bg-gradient-to-r from-[#F3C75B] to-[#F28B55] hover:opacity-95 shadow-sm transition-all inline-flex items-center gap-1.5"
                >
                  FIND YOUR PROTECTION PLAN
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/explore-world"
                  className="px-5 py-2.5 rounded-lg font-bold text-[13px] text-[#FFFDF9] bg-white/15 hover:bg-white/25 border border-white/30 transition-all inline-flex items-center gap-1.5"
                >
                  <Compass className="w-4 h-4 text-[#F3C75B]" />
                  EXPLORE Insurance रथ
                </Link>
              </div>

              {/* Compact Trust & Journey Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-white/85 border-t border-white/15">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#78C94A]" /> Affordability-First AI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#F3C75B]" /> Off-Chain Encrypted Vault
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TierBadge3D tier="gold" className="w-4 h-4" /> Bronze–Diamond Wellness Tiers
                </span>
              </div>
            </div>

            {/* Compact Insurance Discovery Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleHeroSubmit}
                className="bg-[#FFFDF9] text-[#0F172A] rounded-xl p-5 shadow-xl border border-slate-200 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                      Quick Protection Discovery
                    </p>
                    <h2 className="text-[16px] font-extrabold text-[#174E3D]">
                      Estimate Your Ideal Cover Category
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-[#174E3D] mb-1">Age Group</label>
                    <select
                      value={heroAge}
                      onChange={(e) => setHeroAge(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>18–25 yrs</option>
                      <option>26–35 yrs</option>
                      <option>36–45 yrs</option>
                      <option>46+ yrs</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#174E3D] mb-1">
                      Monthly Income
                    </label>
                    <select
                      value={heroIncome}
                      onChange={(e) => setHeroIncome(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>₹15,000–₹30,000</option>
                      <option>₹30,000–₹50,000</option>
                      <option>₹50,000–₹1,00,000</option>
                      <option>₹1,00,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#174E3D] mb-1">
                      Target Coverage
                    </label>
                    <select
                      value={heroCover}
                      onChange={(e) => setHeroCover(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>₹50 Lakh</option>
                      <option>₹1 Crore</option>
                      <option>₹2 Crore</option>
                      <option>₹5 Crore</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#174E3D] mb-1">
                      Responsibilities
                    </label>
                    <select
                      value={heroFamily}
                      onChange={(e) => setHeroFamily(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-medium bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>Parents</option>
                      <option>Spouse & Children</option>
                      <option>Spouse & Parents</option>
                      <option>Self Only</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#087F79] hover:bg-[#174E3D] text-[#FFFDF9] font-bold text-[13px] transition-colors"
                >
                  GET STARTED WITH QUEST AI
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  Illustrative guidance only • Not an official quotation
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMMEDIATE COMPACT SERVICE NAVIGATION STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {[
              { label: 'Pay Premium', icon: CreditCard, action: () => setServiceModal({ title: 'Pay Premium (Demo)', desc: 'Simulated UPI / NetBanking renewal for Policy LQ-DEMO-88421 (₹840 sample).' }) },
              { label: 'Track Claim', icon: Search, to: '/claims-ai' },
              { label: 'Download Policy', icon: Download, action: () => setServiceModal({ title: 'Download e-Policy (Demo)', desc: 'Verified SHA-256 policy documents are accessible inside SecureVault.' }) },
              { label: 'Calculate Coverage', icon: Calculator, href: '#coverage-calculator' },
              { label: 'Find an Advisor', icon: UserCheck, to: '/rewards' },
              { label: 'Contact Support', icon: Phone, href: '#footer-contact' },
            ].map((item) => {
              const Icon = item.icon;
              const inner = (
                <div className="flex items-center justify-center gap-2 py-3.5 px-3 text-[12px] sm:text-[13px] font-bold text-[#174E3D] hover:bg-[#087F79]/6 hover:text-[#087F79] transition-colors">
                  <Icon className="w-4 h-4 text-[#087F79] shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
              if (item.to) return <Link key={item.label} to={item.to}>{inner}</Link>;
              if (item.href) return <a key={item.label} href={item.href}>{inner}</a>;
              return (
                <button key={item.label} onClick={item.action} className="w-full text-left">
                  {inner}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY LIFEQUEST 360° (DIVIDED VALUE STRIP – NO REPETITIVE CARDS) */}
      <section id="why-lifequest" className="py-8 bg-[#F4F7F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                Continuous Financial Wellness
              </span>
              <h2 className="text-[21px] sm:text-[26px] font-extrabold text-[#174E3D]">
                Why Choose Insurance रथ?
              </h2>
            </div>
            <p className="text-[13px] text-slate-600 max-w-md">
              Built around affordability, plain-language clarity, and ongoing policy servicing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {[
              { title: 'Personalised Protection', desc: 'Cover sized to monthly income, liabilities, and dependants—never pushing costly plans.', icon: ShieldCheck },
              { title: 'Intelligent Guidance', desc: 'Quest AI & ClaimCare AI explain terms, exclusions, and claim steps simply.', icon: Sparkles },
              { title: 'Secure Digital Vault', desc: 'Consent-controlled off-chain storage with simulated SHA-256 integrity checks.', icon: Lock },
              { title: 'Responsible Rewards', desc: 'Earn Quest Points for financial literacy, emergency savings, and wellness habits.', icon: Award },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#087F79]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <h3 className="text-[15px] font-bold text-[#174E3D]">{v.title}</h3>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE INSURANCE SOLUTIONS (TABBED HORIZONTAL PANEL + COMPARISON TABLE) */}
      <section id="solutions" className="py-9 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                Illustrative Product Categories
              </span>
              <h2 className="text-[21px] sm:text-[26px] font-extrabold text-[#174E3D]">
                Insurance Solutions & Comparison
              </h2>
            </div>
            <span className="text-[12px] text-slate-500">
              Proposed concepts are clearly distinguished from standard product categories.
            </span>
          </div>

          {/* Horizontal Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar border-b border-slate-200">
            {INSURANCE_SOLUTIONS.map((sol) => {
              const active = sol.id === selectedSolution.id;
              return (
                <button
                  key={sol.id}
                  onClick={() => setSelectedSolutionId(sol.id)}
                  className={`px-3.5 py-2 text-[13px] font-bold whitespace-nowrap border-b-2 transition-colors ${
                    active
                      ? 'border-[#087F79] text-[#087F79]'
                      : 'border-transparent text-slate-600 hover:text-[#174E3D]'
                  }`}
                >
                  {sol.category}
                </button>
              );
            })}
          </div>

          {/* Selected Solution Split Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-xl overflow-hidden bg-[#FFFDF9]">
            <div className="lg:col-span-5 h-56 lg:h-auto bg-slate-100">
              <img
                src={selectedSolution.image}
                alt={selectedSolution.category}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                      selectedSolution.isProposedConcept
                        ? 'bg-[#933FBA]/10 text-[#933FBA]'
                        : 'bg-[#087F79]/10 text-[#087F79]'
                    }`}
                  >
                    {selectedSolution.badge}
                  </span>
                  <span className="text-[12px] font-semibold text-slate-500">
                    {selectedSolution.category}
                  </span>
                </div>
                <h3 className="text-[18px] sm:text-[20px] font-extrabold text-[#174E3D]">
                  {selectedSolution.title}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-slate-600 leading-relaxed">
                  {selectedSolution.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {selectedSolution.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-2 text-[13px] text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#27A65A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500">
                  Illustrative overview • Subject to insurer underwriting & policy terms
                </span>
                <Link
                  to={selectedSolution.route}
                  className="px-4 py-2 rounded-lg bg-[#087F79] hover:bg-[#174E3D] text-white text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  Explore Category <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Commercial Comparison Table (Term vs Savings vs TogetherShield) */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-[#F4F7F6] px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-[15px] font-extrabold text-[#174E3D]">
                Quick Category Comparison: Term vs. Savings vs. TogetherShield
              </h3>
              <span className="text-[11px] text-slate-500 hidden sm:inline">Illustrative Guide</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-white border-b border-slate-200 text-[#174E3D]">
                    <th className="py-2.5 px-4 font-bold">Parameter</th>
                    <th className="py-2.5 px-4 font-bold">Term Life Insurance</th>
                    <th className="py-2.5 px-4 font-bold">Savings-Oriented Plan</th>
                    <th className="py-2.5 px-4 font-bold text-[#933FBA]">TogetherShield (Proposed)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 bg-white">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#174E3D]">Primary Purpose</td>
                    <td className="py-2.5 px-4">High income replacement at low outlay</td>
                    <td className="py-2.5 px-4">Life cover + structured milestone corpus</td>
                    <td className="py-2.5 px-4">Coordinated protection for 2 eligible members</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#174E3D]">Best Suited For</td>
                    <td className="py-2.5 px-4">Earning individuals with dependants/loans</td>
                    <td className="py-2.5 px-4">Long-term goal & disciplined savers</td>
                    <td className="py-2.5 px-4">Dual-income couples & young families</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-[#174E3D]">Payout & Terms</td>
                    <td className="py-2.5 px-4">Nominee benefit on covered event</td>
                    <td className="py-2.5 px-4">Maturity or death benefit per contract</td>
                    <td className="py-2.5 px-4">Beneficiary rules strictly per approved policy</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COVERAGE CALCULATOR + LIFE INSURANCE BASICS */}
      <section id="coverage-calculator" className="py-9 bg-[#F4F7F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Calculator Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                  Insurance Needs Calculator
                </span>
                <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#174E3D]">
                  How Much Coverage Should You Consider?
                </h2>
              </div>
              <Calculator className="w-5 h-5 text-[#087F79] shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1">
                  <span>Your Age</span>
                  <span className="text-[#087F79]">{calcAge} yrs</span>
                </label>
                <input
                  type="range"
                  min={20}
                  max={60}
                  value={calcAge}
                  onChange={(e) => setCalcAge(Number(e.target.value))}
                  className="w-full accent-[#087F79]"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1">
                  <span>Monthly Income</span>
                  <span className="text-[#087F79]">₹{calcIncome.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min={20000}
                  max={250000}
                  step={5000}
                  value={calcIncome}
                  onChange={(e) => setCalcIncome(Number(e.target.value))}
                  className="w-full accent-[#087F79]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#174E3D] mb-1">Dependants</label>
                <select
                  value={calcDependants}
                  onChange={(e) => setCalcDependants(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-[13px] bg-white"
                >
                  <option value={0}>0 (Self Only)</option>
                  <option value={1}>1 Dependant</option>
                  <option value={2}>2 Dependants</option>
                  <option value={3}>3+ Dependants</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#174E3D] mb-1">
                  Existing Personal Cover
                </label>
                <select
                  value={calcExisting}
                  onChange={(e) => setCalcExisting(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-[13px] bg-white"
                >
                  <option value={0}>₹0 (None)</option>
                  <option value={1500000}>₹15 Lakh</option>
                  <option value={5000000}>₹50 Lakh</option>
                  <option value={10000000}>₹1 Crore</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1">
                  <span>Outstanding Loans / Liabilities</span>
                  <span className="text-[#087F79]">{formatINR(calcLiability)}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={10000000}
                  step={500000}
                  value={calcLiability}
                  onChange={(e) => setCalcLiability(Number(e.target.value))}
                  className="w-full accent-[#087F79]"
                />
              </div>
            </div>
          </div>

          {/* Output + Educational Assumptions */}
          <div className="lg:col-span-5 bg-[#174E3D] text-[#FFFDF9] rounded-xl p-5 sm:p-6 space-y-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C75B]">
              Illustrative Protection Estimate
            </span>
            <div className="text-3xl font-extrabold">{formatINR(netRecommendedCover)}</div>
            <p className="text-[13px] text-white/85 leading-relaxed">
              Based on a <strong>{multiplier}× annual income</strong> benchmark for age {calcAge},
              plus ₹5 Lakh per dependant and liabilities, minus existing personal cover.
            </p>
            <div className="p-3 rounded-lg bg-black/20 text-[11px] text-white/85 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#F3C75B] shrink-0 mt-0.5" />
              <span>
                Educational estimate only—not an official premium quotation. Actual eligibility and
                premiums depend on insurer underwriting.
              </span>
            </div>
            <div className="pt-1 flex gap-2.5">
              <Link
                to="/quest-ai"
                className="flex-1 py-2.5 rounded-lg bg-[#F3C75B] text-[#174E3D] font-extrabold text-[13px] text-center hover:opacity-95"
              >
                Compare Options in Quest AI
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE LIFEQUEST DIFFERENCE (INTERACTIVE 5-INNOVATION EXPLORER) */}
      <section className="py-9 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                Technology & Product Innovations
              </span>
              <h2 className="text-[21px] sm:text-[26px] font-extrabold text-[#174E3D]">
                The Insurance रथ Difference
              </h2>
            </div>
            <span className="text-[12px] text-slate-500">
              Select an innovation below to inspect how it works
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-xl overflow-hidden">
            {/* Left Vertical Selector */}
            <div className="lg:col-span-4 bg-[#F4F7F6] border-b lg:border-b-0 lg:border-r border-slate-200 divide-y divide-slate-200">
              {INNOVATION_TABS.map((tab, idx) => {
                const active = tab.id === selectedInnovation.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedInnovationId(tab.id)}
                    className={`w-full px-4 py-3.5 text-left transition-colors flex items-center justify-between ${
                      active
                        ? 'bg-white border-l-4 border-l-[#087F79] text-[#174E3D]'
                        : 'text-slate-600 hover:bg-white/60'
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-bold text-[#087F79]">0{idx + 1}</p>
                      <p className="text-[14px] font-extrabold">{tab.name}</p>
                    </div>
                    <ArrowRight className={`w-4 h-4 ${active ? 'text-[#087F79]' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Preview Panel */}
            <div className="lg:col-span-8 p-5 sm:p-6 bg-white flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <InnovationArt className="w-20 h-20 shrink-0" />
              <div className="space-y-2.5 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                  {selectedInnovation.tagline}
                </p>
                <h3 className="text-[18px] font-extrabold text-[#174E3D]">
                  {selectedInnovation.name}
                </h3>
                <p className="text-[13px] sm:text-[14px] text-slate-600 leading-relaxed">
                  {selectedInnovation.summary}
                </p>
                <ul className="space-y-1">
                  {selectedInnovation.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-[13px] text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#27A65A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to={selectedInnovation.to}
                    className="px-4 py-2 rounded-lg bg-[#087F79] hover:bg-[#174E3D] text-white text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    {selectedInnovation.cta} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAMILY PROTECTION & CLAIMS READINESS (EDITORIAL SPLIT) */}
      <section className="py-9 bg-[#F4F7F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/assets/advisor-family.jpg"
              alt="Indian family discussing policy protection with an advisor"
              className="w-full h-64 object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
              Claims Clarity & Policy Servicing
            </span>
            <h2 className="text-[21px] sm:text-[26px] font-extrabold text-[#174E3D]">
              How Claims & Family Protection Work Together
            </h2>
            <p className="text-[13px] sm:text-[14px] text-slate-600 leading-relaxed">
              A life insurance policy is only as reassuring as its claim experience. Insurance रथ
              keeps your nominee details, policy checksums, and required claim documents (Claim
              Form, KYC, Discharge Summary or Official Certificates) organised ahead of time—while
              final claim verification and settlement always remain with the insurer.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                <p className="text-[13px] font-bold text-[#174E3D]">Documents Required for Claims</p>
                <p className="text-[12px] text-slate-600 mt-1">
                  Policy reference, Claimant KYC, Bank proof, and event-specific hospital or
                  municipal records.
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                <p className="text-[13px] font-bold text-[#174E3D]">Flexible Premium Servicing</p>
                <p className="text-[12px] text-slate-600 mt-1">
                  Monthly or annual modes with automated renewal reminders in your dashboard.
                </p>
              </div>
            </div>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to="/claims-ai"
                className="px-4 py-2 rounded-lg bg-[#087F79] text-white text-[13px] font-bold hover:bg-[#174E3D] transition-colors inline-flex items-center gap-1.5"
              >
                Open ClaimCare Checklist <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/shared-insurance"
                className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-[#174E3D] text-[13px] font-bold hover:border-[#087F79] transition-colors"
              >
                Explore TogetherShield
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SUBTLE GAMIFICATION & REWARDS STRIP */}
      <section className="py-8 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-gradient-to-r from-[#174E3D] via-[#087F79] to-[#933FBA] p-5 sm:p-6 text-[#FFFDF9] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C75B]">
                Insurance रथ Rewards & 3D Exploration
              </span>
              <h2 className="text-[20px] sm:text-[24px] font-extrabold">
                Responsible Financial Habits, Rewarded From Bronze to Diamond
              </h2>
              <p className="text-[13px] text-white/90">
                Complete educational quests, build emergency savings, and explore the interactive
                5-island adventure world.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {MEMBERSHIP_TIERS.map((t) => (
                  <span
                    key={t.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-[11px] font-bold"
                  >
                    <TierBadge3D tier={t.id} className="w-4 h-4" />
                    {t.name.replace(' Member', '')}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <img
                src="/assets/rewards-3d.jpg"
                alt="Illustrative Rewards"
                className="w-20 h-20 rounded-lg object-cover bg-white p-1 hidden sm:block"
              />
              <div className="flex flex-col gap-2 w-full sm:w-auto">
                <Link
                  to="/explore-world"
                  className="px-4 py-2 rounded-lg bg-[#F3C75B] text-[#174E3D] text-[13px] font-extrabold text-center hover:opacity-95 inline-flex items-center justify-center gap-1.5"
                >
                  <Compass className="w-4 h-4" /> Explore 3D World
                </Link>
                <Link
                  to="/rewards"
                  className="px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-white text-[13px] font-bold text-center hover:bg-white/25"
                >
                  View Rewards Marketplace
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. KNOWLEDGE CENTRE + FAQS + DEMO STORIES (COMPACT 2-COLUMN GRID) */}
      <section id="knowledge-centre" className="py-9 bg-[#F4F7F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Knowledge Centre List */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                Insurance & Financial Literacy
              </span>
              <h2 className="text-[21px] sm:text-[25px] font-extrabold text-[#174E3D]">
                Knowledge Centre
              </h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {KNOWLEDGE_ARTICLES.map((art) => (
                <button
                  key={art.id}
                  onClick={() => setActiveArticle(art)}
                  className="w-full px-4 py-3.5 text-left hover:bg-[#087F79]/5 transition-colors flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#087F79]">
                      <span>{art.category}</span>
                      <span className="text-slate-400">• {art.readTime}</span>
                    </div>
                    <h3 className="text-[14px] font-bold text-[#174E3D] mt-0.5">{art.title}</h3>
                    <p className="text-[12px] text-slate-600 mt-0.5">{art.summary}</p>
                  </div>
                  <BookOpen className="w-4 h-4 text-[#087F79] shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </div>

          {/* FAQs + Illustrative Demo Stories */}
          <div id="faq-section" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#087F79]">
                  Clarity & Governance
                </span>
                <h2 className="text-[21px] sm:text-[25px] font-extrabold text-[#174E3D]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 font-bold text-[13px] text-[#174E3D]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#087F79]' : 'text-slate-400'
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3.5 text-[12px] sm:text-[13px] text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clearly Labelled Illustrative Demo Personas */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Illustrative Demo Personas (Not Real Endorsements)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DEMO_TESTIMONIALS.map((t) => (
                  <div
                    key={t.name}
                    className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2"
                  >
                    <p className="text-[12px] text-slate-700 leading-relaxed">{t.quote}</p>
                    <div className="pt-2 border-t border-slate-100">
                      <p className="text-[12px] font-bold text-[#174E3D]">{t.name}</p>
                      <p className="text-[11px] text-slate-500">{t.city}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-extrabold uppercase text-[#087F79]">
              {activeArticle.category} • {activeArticle.readTime}
            </span>
            <h3 className="text-lg font-extrabold text-[#174E3D] mt-1">{activeArticle.title}</h3>
            <div className="mt-3 space-y-2.5 text-[13px] text-slate-700 leading-relaxed">
              {activeArticle.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Customer Service Shortcut Modal */}
      {serviceModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setServiceModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-extrabold text-[#174E3D]">{serviceModal.title}</h3>
            <p className="text-[13px] text-slate-600 mt-2 leading-relaxed">{serviceModal.desc}</p>
            <div className="mt-4 flex gap-2.5">
              <button
                onClick={() => {
                  setServiceModal(null);
                  navigate('/dashboard');
                }}
                className="flex-1 py-2.5 rounded-lg bg-[#087F79] text-white text-xs font-bold"
              >
                Open Policyholder Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
