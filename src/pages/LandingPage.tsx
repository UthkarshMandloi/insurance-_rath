import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Lock,
  Award,
  Calculator,
  FileText,
  CreditCard,
  Download,
  UserCog,
  Search,
  UserCheck,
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

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();

  // Hero Discovery Form State
  const [heroAge, setHeroAge] = useState('26–35 yrs');
  const [heroIncome, setHeroIncome] = useState('₹50,000–₹1,00,000');
  const [heroCover, setHeroCover] = useState('₹1 Crore');
  const [heroFamily, setHeroFamily] = useState('Spouse & Parents');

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
    <div className="space-y-16 sm:space-y-20 pb-8">
      {/* EDITORIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-[#174E3D] text-[#FFFDF9]">
        <div className="absolute inset-0">
          <img
            src="/assets/hero-family.jpg"
            alt="Smiling Indian family in a sunlit living room"
            className="w-full h-full object-cover object-center opacity-55 sm:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#174E3D]/95 via-[#174E3D]/80 to-[#087F79]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-xs font-bold text-[#F3C75B]">
                <Sparkles className="w-3.5 h-3.5" />
                Proposed for SBI Life IdeationX • Next-Gen Protection Ecosystem
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Your Family’s Future Deserves More Than Protection.
              </h1>

              <p className="text-sm sm:text-lg text-white/90 max-w-2xl leading-relaxed">
                Discover a smarter way to secure your loved ones, build financial confidence and
                make every step towards financial wellness rewarding.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#coverage-calculator"
                  className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-[#174E3D] bg-gradient-to-r from-[#F3C75B] to-[#F28B55] hover:opacity-95 shadow-lg transition-all inline-flex items-center justify-center gap-2"
                >
                  FIND YOUR PROTECTION PLAN
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/explore-world"
                  className="px-6 py-3.5 rounded-xl font-bold text-sm text-[#FFFDF9] bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-xs transition-all inline-flex items-center justify-center gap-2"
                >
                  <Compass className="w-4 h-4 text-[#F3C75B]" />
                  EXPLORE LIFEQUEST 360°
                </Link>
              </div>

              {/* Subtle Game-Inspired Floating Journey Indicator */}
              <div className="pt-2 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/25 backdrop-blur-xs border border-white/15 text-xs">
                <TierBadge3D tier="gold" className="w-8 h-8 shrink-0" />
                <div>
                  <p className="font-bold text-[#F3C75B]">Financial Wellness Journey Active</p>
                  <p className="text-white/80">Complete milestones to unlock Bronze → Diamond rewards</p>
                </div>
              </div>
            </motion.div>

            {/* Compact Insurance Discovery Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <form
                onSubmit={handleHeroSubmit}
                className="bg-[#FFFDF9] text-[#0F172A] rounded-3xl p-6 shadow-2xl border border-white/60 space-y-4"
              >
                <div className="border-b border-slate-100 pb-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#087F79]">
                    Quick Protection Discovery
                  </p>
                  <h2 className="text-lg font-extrabold text-[#174E3D] mt-0.5">
                    Personalise Your Illustrative Plan
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#174E3D] mb-1">Age Group</label>
                    <select
                      value={heroAge}
                      onChange={(e) => setHeroAge(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>18–25 yrs</option>
                      <option>26–35 yrs</option>
                      <option>36–45 yrs</option>
                      <option>46+ yrs</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174E3D] mb-1">
                      Monthly Income
                    </label>
                    <select
                      value={heroIncome}
                      onChange={(e) => setHeroIncome(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>₹15,000–₹30,000</option>
                      <option>₹30,000–₹50,000</option>
                      <option>₹50,000–₹1,00,000</option>
                      <option>₹1,00,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174E3D] mb-1">
                      Target Coverage
                    </label>
                    <select
                      value={heroCover}
                      onChange={(e) => setHeroCover(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-[#087F79]"
                    >
                      <option>₹50 Lakh</option>
                      <option>₹1 Crore</option>
                      <option>₹2 Crore</option>
                      <option>₹5 Crore</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#174E3D] mb-1">
                      Responsibilities
                    </label>
                    <select
                      value={heroFamily}
                      onChange={(e) => setHeroFamily(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-[#087F79]"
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
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#087F79] to-[#27A65A] text-[#FFFDF9] font-extrabold text-sm hover:opacity-95 shadow-sm transition-all"
                >
                  GET STARTED WITH QUEST AI
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  Illustrative guidance only • No spam, no obligation
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION A – WHY LIFEQUEST 360° */}
      <section id="why-lifequest" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-2">
            Continuous Financial Wellness
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
            Why LIFEQUEST 360°?
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Moving beyond one-time policy issuance to a transparent, lifelong protection and
            wellness relationship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Personalised Protection',
              desc: 'Recommendations sized to your real earning capacity, liabilities, and family dependants—never pushing unaffordable plans.',
              icon: ShieldCheck,
              color: 'bg-[#27A65A]/10 text-[#27A65A]',
            },
            {
              title: 'Intelligent Financial Guidance',
              desc: 'Quest AI and ClaimCare AI translate complex policy jargon, exclusions, and claim steps into plain language.',
              icon: Sparkles,
              color: 'bg-[#087F79]/10 text-[#087F79]',
            },
            {
              title: 'Secure Digital Experience',
              desc: 'Privacy-first consent tokens and cryptographic document verification—without storing sensitive PII on public chains.',
              icon: Lock,
              color: 'bg-[#0866B2]/10 text-[#0866B2]',
            },
            {
              title: 'Rewards for Responsible Engagement',
              desc: 'Earn illustrative Quest Points for completing financial literacy, emergency savings, and wellness milestones.',
              icon: Award,
              color: 'bg-[#F28B55]/15 text-[#F28B55]',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#174E3D]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION B – EXPLORE INSURANCE SOLUTIONS */}
      <section id="solutions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-2">
              Illustrative Product Categories
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
              Explore Insurance Solutions
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Categories below illustrate how LIFEQUEST 360° organises protection. Proposed product
            concepts are clearly labelled separately from standard categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSURANCE_SOLUTIONS.map((sol) => (
            <div
              key={sol.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={sol.image}
                    alt={sol.category}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                      sol.isProposedConcept
                        ? 'bg-[#933FBA] text-white'
                        : 'bg-[#FFFDF9]/95 text-[#174E3D]'
                    }`}
                  >
                    {sol.badge}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79]">
                    {sol.category}
                  </p>
                  <h3 className="text-lg font-extrabold text-[#174E3D]">{sol.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {sol.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {sol.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#27A65A] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100">
                <Link
                  to={sol.route}
                  className="w-full py-2.5 rounded-xl bg-[#087F79]/10 hover:bg-[#087F79] text-[#087F79] hover:text-white text-xs font-extrabold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION C – FIND THE RIGHT COVERAGE (INTERACTIVE CALCULATOR) */}
      <section id="coverage-calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#087F79]">
              <Calculator className="w-4 h-4" />
              Interactive Insurance Needs Calculator
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
              Find the Right Coverage for Your Family
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1.5">
                  <span>Your Age</span>
                  <span className="text-[#087F79]">{calcAge} years</span>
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
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1.5">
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
                <label className="block text-xs font-bold text-[#174E3D] mb-1.5">
                  Financial Dependants
                </label>
                <select
                  value={calcDependants}
                  onChange={(e) => setCalcDependants(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value={0}>0 (Self Only)</option>
                  <option value={1}>1 Dependant</option>
                  <option value={2}>2 Dependants</option>
                  <option value={3}>3+ Dependants</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#174E3D] mb-1.5">
                  Existing Personal Life Cover
                </label>
                <select
                  value={calcExisting}
                  onChange={(e) => setCalcExisting(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value={0}>₹0 (None)</option>
                  <option value={1500000}>₹15 Lakh</option>
                  <option value={5000000}>₹50 Lakh</option>
                  <option value={10000000}>₹1 Crore</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="flex justify-between text-xs font-bold text-[#174E3D] mb-1.5">
                  <span>Outstanding Loans / Responsibilities</span>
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

          <div className="lg:col-span-5 bg-gradient-to-br from-[#174E3D] to-[#087F79] rounded-3xl p-6 sm:p-7 text-[#FFFDF9] space-y-4 shadow-lg">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3C75B]">
              Illustrative Protection Estimate
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold">
              {formatINR(netRecommendedCover)}
            </div>
            <p className="text-xs text-white/85 leading-relaxed">
              <strong>Assumptions:</strong> Uses a {multiplier}× annual income replacement
              benchmark for age {calcAge}, plus ₹5 Lakh buffer per dependant and outstanding
              liabilities, minus your existing personal cover.
            </p>
            <div className="p-3 rounded-xl bg-black/20 text-[11px] text-white/85 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#F3C75B] shrink-0 mt-0.5" />
              <span>
                Educational estimate only—not an official premium quotation or underwriting offer.
              </span>
            </div>
            <Link
              to="/quest-ai"
              className="w-full py-3 rounded-xl bg-[#F3C75B] text-[#174E3D] font-extrabold text-sm hover:opacity-95 transition-opacity inline-flex items-center justify-center gap-2"
            >
              Discuss Options with Quest AI
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION D – THE LIFEQUEST DIFFERENCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-2">
            Five Core Innovations
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
            The LIFEQUEST Difference
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { name: 'Quest AI', desc: 'Affordability-first conversational insurance guide.', to: '/quest-ai', Art: QuestAIIllustration },
            { name: 'SecureVault', desc: 'Consent tokens & cryptographic doc verification.', to: '/security', Art: SecureVaultIllustration },
            { name: 'ClaimCare AI', desc: 'Step-by-step claim preparation & tracking.', to: '/claims-ai', Art: ClaimCareIllustration },
            { name: 'TogetherShield', desc: 'Proposed couple & family shared cover.', to: '/shared-insurance', Art: TogetherShieldIllustration },
            { name: 'QuestPartner', desc: 'Suitability-first agent rewards marketplace.', to: '/rewards', Art: TrophyGiftIllustration },
          ].map((inn) => {
            const Art = inn.Art;
            return (
              <Link
                key={inn.name}
                to={inn.to}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#087F79] shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <Art className="w-14 h-14 mb-3 group-hover:scale-105 transition-transform" />
                  <h3 className="text-base font-extrabold text-[#174E3D]">{inn.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{inn.desc}</p>
                </div>
                <span className="mt-4 text-xs font-extrabold text-[#087F79] inline-flex items-center gap-1">
                  Open Preview <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION E – HOW LIFEQUEST WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#174E3D] text-[#FFFDF9] rounded-3xl p-6 sm:p-10">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F3C75B] mb-1">
              Simple 5-Step Journey
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold">How LIFEQUEST Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {[
              ['01', 'Discover', 'Assess your income, dependants & protection gap.'],
              ['02', 'Get Guided', 'Compare simple categories with Quest AI.'],
              ['03', 'Choose Protection', 'Select an illustrative plan aligned to your budget.'],
              ['04', 'Stay Protected', 'Verify docs in SecureVault & track claims easily.'],
              ['05', 'Earn Rewards', 'Complete wellness & savings quests for rewards.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="bg-white/10 rounded-2xl p-4 border border-white/15">
                <span className="text-xs font-extrabold text-[#F3C75B]">STEP {num}</span>
                <h3 className="text-base font-extrabold mt-1">{title}</h3>
                <p className="text-xs text-white/80 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F – FAMILY PROTECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 h-64 lg:h-full min-h-[280px]">
            <img
              src="/assets/advisor-family.jpg"
              alt="Indian family reviewing financial protection with an advisor"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
            <span className="px-3 py-1 rounded-full bg-[#933FBA]/10 text-[#933FBA] text-xs font-extrabold">
              Proposed Family Innovation • TogetherShield
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
              Protecting Families Together, With Complete Clarity
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Modern Indian households often rely on dual incomes while supporting both children and
              ageing parents. TogetherShield explores how two eligible members can coordinate
              shared protection under one transparent arrangement—with clear beneficiary rules
              defined by the policy contract.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/shared-insurance"
                className="px-5 py-2.5 rounded-xl bg-[#087F79] text-white text-sm font-bold hover:opacity-95 inline-flex items-center gap-2"
              >
                Try Shared Protection Simulator
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G – CLAIMS AND CUSTOMER SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-1">
              24×7 Digital Servicing (Demo)
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
              Claims & Customer Services
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[
            { label: 'File a Claim', icon: FileText, to: '/claims-ai' },
            { label: 'Track a Claim', icon: Search, to: '/claims-ai' },
            { label: 'Pay Premium', icon: CreditCard, modal: { title: 'Pay Premium (Demo)', desc: 'Simulated UPI / NetBanking renewal flow for Policy LQ-DEMO-88421 (₹840 sample).' } },
            { label: 'Download Policy Docs', icon: Download, modal: { title: 'e-Policy Vault (Demo)', desc: 'Verified SHA-256 policy PDF checksums are available inside SecureVault.' } },
            { label: 'Update Policy Details', icon: UserCog, modal: { title: 'Update Contact / Nominee (Demo)', desc: 'Request demographic or nominee updates with OTP & consent verification.' } },
            { label: 'Application Status', icon: CheckCircle2, to: '/dashboard' },
            { label: 'Find an Advisor', icon: UserCheck, to: '/rewards' },
          ].map((srv) => {
            const Icon = srv.icon;
            if (srv.to) {
              return (
                <Link
                  key={srv.label}
                  to={srv.to}
                  className="bg-white rounded-2xl p-4 border border-slate-200/90 hover:border-[#087F79] shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center gap-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#087F79]/10 text-[#087F79] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#174E3D]">{srv.label}</span>
                </Link>
              );
            }
            return (
              <button
                key={srv.label}
                onClick={() => setServiceModal(srv.modal!)}
                className="bg-white rounded-2xl p-4 border border-slate-200/90 hover:border-[#087F79] shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center gap-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#087F79]/10 text-[#087F79] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-[#174E3D]">{srv.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION H – LIFEQUEST REWARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#174E3D] via-[#087F79] to-[#933FBA] rounded-3xl p-6 sm:p-10 text-[#FFFDF9] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold text-[#F3C75B]">
              <Sparkles className="w-3.5 h-3.5" />
              LIFEQUEST Rewards & 3D World
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Level Up Your Financial Wellness: Bronze to Diamond
            </h2>
            <p className="text-sm text-white/90 leading-relaxed">
              Earn XP for completing financial education, building emergency savings, and verifying
              documents—without ever incentivising unsuitable policy purchases.
            </p>
            <div className="flex flex-wrap gap-3">
              {MEMBERSHIP_TIERS.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2"
                >
                  <TierBadge3D tier={t.id} className="w-7 h-7" />
                  <span className="text-xs font-bold">{t.name.replace(' Member', '')}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/explore-world"
                className="px-5 py-3 rounded-xl bg-[#F3C75B] text-[#174E3D] text-sm font-extrabold hover:opacity-95 inline-flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                Explore 3D Fantasy World
              </Link>
              <Link
                to="/rewards"
                className="px-5 py-3 rounded-xl bg-white/15 border border-white/25 text-white text-sm font-bold hover:bg-white/25"
              >
                Open Rewards Marketplace
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <img
              src="/assets/rewards-3d.jpg"
              alt="3D Gift Box, Smartwatch, Headphones and Trophy"
              className="rounded-2xl object-cover h-44 w-full bg-white p-2 shadow-lg"
            />
            <img
              src="/assets/fantasy-world.jpg"
              alt="LIFEQUEST 3D Adventure World"
              className="rounded-2xl object-cover h-44 w-full shadow-lg border border-white/20"
            />
          </div>
        </div>
      </section>

      {/* SECTION I – CUSTOMER TESTIMONIALS (ILLUSTRATIVE DEMO) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-1">
            Illustrative Demo Stories
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
            How Families Experience LIFEQUEST 360°
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Sample personas created for IdeationX demonstration—not real customer endorsements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEMO_TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3"
            >
              <p className="text-sm text-slate-700 leading-relaxed italic">{t.quote}</p>
              <div className="pt-3 border-t border-slate-100">
                <p className="text-sm font-extrabold text-[#174E3D]">{t.name}</p>
                <p className="text-xs text-slate-500">
                  {t.role} • {t.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION J – KNOWLEDGE CENTRE */}
      <section id="knowledge-centre" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-1">
            Financial & Insurance Literacy
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">Knowledge Centre</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {KNOWLEDGE_ARTICLES.map((art) => (
            <button
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#087F79] shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-[#087F79] mb-2">
                  <span>{art.category}</span>
                  <span className="text-slate-400">{art.readTime}</span>
                </div>
                <h3 className="text-base font-extrabold text-[#174E3D]">{art.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{art.summary}</p>
              </div>
              <span className="mt-4 text-xs font-bold text-[#087F79] inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Read Guide
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION K – FAQ */}
      <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#087F79] mb-1">
            Clarity & Transparency
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174E3D]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#174E3D]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#087F79]' : 'text-slate-400'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Knowledge Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-extrabold uppercase text-[#087F79]">
              {activeArticle.category} • {activeArticle.readTime}
            </span>
            <h3 className="text-xl font-extrabold text-[#174E3D] mt-1">{activeArticle.title}</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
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
          <div className="bg-[#FFFDF9] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setServiceModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-extrabold text-[#174E3D]">{serviceModal.title}</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{serviceModal.desc}</p>
            <div className="mt-5 flex gap-2.5">
              <button
                onClick={() => {
                  setServiceModal(null);
                  navigate('/dashboard');
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#087F79] text-white text-xs font-bold"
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
