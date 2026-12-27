import {
  AchievementItem,
  ActivePolicy,
  ConsentPermission,
  CustomerLeaderboardEntry,
  IncomeJourneyTier,
  InsuranceRecommendation,
  LeaderboardAgent,
  LedgerBlock,
  MembershipTier,
  RewardItem,
  UserMission,
  WorldRegion,
} from '../types';

export const LIFEQUEST_WORLD_REGIONS: WorldRegion[] = [
  {
    id: 'protection',
    name: 'PROTECTION KINGDOM',
    subtitle: 'Insurance & Family Security',
    description:
      'Explore Quest AI’s affordability-first term & health guidance and build a resilient shield around your dependants.',
    progress: 85,
    missionsCount: 2,
    rewardHighlight: '+300 XP & Family Guardian Badge',
    route: '/quest-ai',
    ctaLabel: 'Enter Quest AI',
    gradient: 'from-[#174E3D] to-[#27A65A]',
    accent: '#78C94A',
  },
  {
    id: 'savings',
    name: 'SAVINGS VALLEY',
    subtitle: 'Savings & Emergency Funds',
    description:
      'Build your 6-month emergency buffer and automate income-adaptive savings milestones without straining cash flow.',
    progress: 72,
    missionsCount: 1,
    rewardHighlight: '+200 XP & Savings Starter Badge',
    route: '/shared-insurance',
    ctaLabel: 'Explore TogetherShield',
    gradient: 'from-[#087F79] to-[#F28B55]',
    accent: '#F3C75B',
  },
  {
    id: 'wealth',
    name: 'WEALTH HORIZON',
    subtitle: 'Financial Growth & Education',
    description:
      'Master plain-language insurance concepts—Sum Insured, Waiting Periods, and Exclusions—to make informed decisions.',
    progress: 60,
    missionsCount: 1,
    rewardHighlight: '+100 XP & Wellness Explorer',
    route: '/security',
    ctaLabel: 'Inspect SecureVault',
    gradient: 'from-[#933FBA] to-[#087F79]',
    accent: '#B9B5E8',
  },
  {
    id: 'wellness',
    name: 'WELLNESS ISLAND',
    subtitle: 'Health, Claims & Lifestyle',
    description:
      'Stay proactive with wellness habits and navigate claims without confusion using ClaimCare AI’s guided checklists.',
    progress: 78,
    missionsCount: 1,
    rewardHighlight: '+150 XP & Claim Champion',
    route: '/claims-ai',
    ctaLabel: 'Open ClaimCare AI',
    gradient: 'from-[#D66ACB] to-[#933FBA]',
    accent: '#FFFDF9',
  },
  {
    id: 'rewards',
    name: 'REWARDS ARENA',
    subtitle: 'Achievements, XP & Marketplace',
    description:
      'Unlock tier badges from Bronze to Diamond, climb the leaderboard, and explore QuestPartner’s illustrative rewards.',
    progress: 80,
    missionsCount: 3,
    rewardHighlight: 'Exclusive Tier Perks & Chests',
    route: '/rewards',
    ctaLabel: 'Enter Rewards Arena',
    gradient: 'from-[#174E3D] via-[#087F79] to-[#933FBA]',
    accent: '#F3C75B',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'bronze',
    name: 'Bronze Member',
    minXP: 0,
    nextTierXP: 500,
    gradient: 'from-[#78350F] via-[#B45309] to-[#D97706]',
    accentColor: '#F59E0B',
    benefits: ['Quest AI Guided Access', 'Basic Financial Wellness Score'],
  },
  {
    id: 'silver',
    name: 'Silver Member',
    minXP: 500,
    nextTierXP: 1200,
    gradient: 'from-[#475569] via-[#64748B] to-[#94A3B8]',
    accentColor: '#CBD5E1',
    benefits: ['Priority ClaimCare Checklist', '2x Quest Completion Streaks'],
  },
  {
    id: 'gold',
    name: 'Gold Member',
    minXP: 1200,
    nextTierXP: 2200,
    gradient: 'from-[#087F79] via-[#27A65A] to-[#F3C75B]',
    accentColor: '#F3C75B',
    benefits: ['VIP Wellness Challenges', 'TogetherShield Priority Simulator', '1.5x Bonus XP'],
  },
  {
    id: 'platinum',
    name: 'Platinum Member',
    minXP: 2200,
    nextTierXP: 3500,
    gradient: 'from-[#174E3D] via-[#087F79] to-[#933FBA]',
    accentColor: '#B9B5E8',
    benefits: ['Dedicated Advisor Support', 'Exclusive Partner Vouchers', 'Zero-Wait Vault Audits'],
  },
  {
    id: 'diamond',
    name: 'Diamond Member',
    minXP: 3500,
    nextTierXP: null,
    gradient: 'from-[#933FBA] via-[#D66ACB] to-[#087F79]',
    accentColor: '#F3C75B',
    benefits: ['All-Ecosystem VIP Concierge', 'Max Tier Multiplier', 'Annual Wellness Summit'],
  },
];

export function getTierForXP(xp: number): {
  current: MembershipTier;
  next: MembershipTier | null;
  progressPercent: number;
} {
  let current = MEMBERSHIP_TIERS[0];
  for (const t of MEMBERSHIP_TIERS) {
    if (xp >= t.minXP) current = t;
  }
  const idx = MEMBERSHIP_TIERS.findIndex((t) => t.id === current.id);
  const next = idx < MEMBERSHIP_TIERS.length - 1 ? MEMBERSHIP_TIERS[idx + 1] : null;
  if (!next) return { current, next: null, progressPercent: 100 };
  const span = next.minXP - current.minXP;
  const gained = xp - current.minXP;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return { current, next, progressPercent };
}

export const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'First Protection Plan',
    description: 'Completed your initial protection profile review.',
    xpBonus: 100,
    unlocked: true,
    category: 'Protection',
  },
  {
    id: 'ach-2',
    title: 'Family Guardian',
    description: 'Explored or linked shared protection for your loved ones.',
    xpBonus: 150,
    unlocked: true,
    category: 'Family',
  },
  {
    id: 'ach-3',
    title: 'Savings Starter',
    description: 'Completed a monthly emergency savings goal quest.',
    xpBonus: 120,
    unlocked: false,
    category: 'Savings',
  },
  {
    id: 'ach-4',
    title: 'Claim Assistance Champion',
    description: 'Prepared or tracked a claim workflow in ClaimCare AI.',
    xpBonus: 150,
    unlocked: false,
    category: 'Claims',
  },
  {
    id: 'ach-5',
    title: 'Wellness Explorer',
    description: 'Learned an insurance concept & boosted wellness.',
    xpBonus: 100,
    unlocked: false,
    category: 'Wellness',
  },
  {
    id: 'ach-6',
    title: 'Digital Security Champion',
    description: 'Verified digital document integrity in SecureVault.',
    xpBonus: 150,
    unlocked: false,
    category: 'Security',
  },
];

export const CUSTOMER_LEADERBOARD: CustomerLeaderboardEntry[] = [
  {
    rank: 1,
    name: 'Diya Malhotra',
    initials: 'DM',
    xp: 3640,
    tier: 'diamond',
    avatarColor: 'from-purple-600 to-indigo-700',
  },
  {
    rank: 2,
    name: 'Kabir Verma',
    initials: 'KV',
    xp: 2480,
    tier: 'platinum',
    avatarColor: 'from-sky-500 to-blue-700',
  },
  {
    rank: 3,
    name: 'Aarav Sharma (You)',
    initials: 'AS',
    xp: 1450,
    tier: 'gold',
    avatarColor: 'from-[#002B5C] to-[#0866B2]',
    isCurrentUser: true,
  },
  {
    rank: 4,
    name: 'Sneha Iyer',
    initials: 'SI',
    xp: 980,
    tier: 'silver',
    avatarColor: 'from-slate-500 to-slate-700',
  },
  {
    rank: 5,
    name: 'Arjun Patel',
    initials: 'AP',
    xp: 420,
    tier: 'bronze',
    avatarColor: 'from-amber-600 to-amber-800',
  },
];

export const INCOME_JOURNEY_TIERS: IncomeJourneyTier[] = [
  {
    id: 'starter',
    label: '₹15,000 – ₹30,000',
    monthlyRange: '₹15,000–₹30,000 / mo',
    suggestedCover: '₹25 Lakh – ₹50 Lakh (Illustrative)',
    monthlyAllocation: '~₹450 – ₹750 / mo sample',
    savingsGoal: '₹1,500 / mo Emergency Buffer',
    recommendedFocus: 'Affordable Term Protection + Micro-Savings Habit',
    pillars: {
      protect: 'Essential Term & Accidental Cover',
      save: 'Auto-roundup emergency corpus',
      grow: 'Goal-based disciplined SIP starter',
      rewardPoints: '+350 Quest Points on onboarding',
    },
  },
  {
    id: 'emerging',
    label: '₹30,000 – ₹50,000',
    monthlyRange: '₹30,000–₹50,000 / mo',
    suggestedCover: '₹50 Lakh – ₹1 Crore (Illustrative)',
    monthlyAllocation: '~₹850 – ₹1,400 / mo sample',
    savingsGoal: '₹4,000 / mo Family Security Fund',
    recommendedFocus: 'Family & Parents Protection + Health Top-up',
    pillars: {
      protect: 'Income-matched Term + Health Shield',
      save: 'Adaptive 6-month emergency vault',
      grow: 'Balanced wealth & tax-smart allocation',
      rewardPoints: '+600 Quest Points on milestones',
    },
  },
  {
    id: 'growing',
    label: '₹50,000 – ₹1,00,000',
    monthlyRange: '₹50,000–₹1,00,000 / mo',
    suggestedCover: '₹1 Crore – ₹2 Crore (Illustrative)',
    monthlyAllocation: '~₹1,600 – ₹2,800 / mo sample',
    savingsGoal: '₹10,000 / mo Wealth + Education Goal',
    recommendedFocus: 'TogetherShield Couple Cover + Long-Term Growth',
    pillars: {
      protect: 'Shared Couple Protection + Critical Illness',
      save: 'Automated liquidity & milestone buckets',
      grow: 'Long-horizon compounding portfolio',
      rewardPoints: '+1,000 Quest Points & Gold Tier',
    },
  },
  {
    id: 'established',
    label: '₹1,00,000+',
    monthlyRange: '₹1,00,000+ / mo',
    suggestedCover: '₹2 Crore – ₹5 Crore (Illustrative)',
    monthlyAllocation: '~₹3,200 – ₹5,500 / mo sample',
    savingsGoal: '₹25,000+ / mo Multi-Goal Corpus',
    recommendedFocus: 'Comprehensive Family Estate + Wealth Legacy',
    pillars: {
      protect: 'Whole-family multi-layered protection',
      save: 'High-yield goal & retirement reserves',
      grow: 'Diversified long-term wealth engine',
      rewardPoints: '+1,500 Quest Points & Platinum Tier',
    },
  },
];

export const SAMPLE_RECOMMENDATIONS: Record<string, InsuranceRecommendation[]> = {
  affordable_family: [
    {
      id: 'rec-term-essential',
      category: 'Pure Term Life Protection',
      name: 'Insurance रथ Essential Term Shield (Illustrative)',
      illustrativeCoverage: '₹50 Lakh – ₹75 Lakh',
      samplePremium: '₹680 / month (Sample)',
      premiumFrequency: 'Monthly / Annual',
      suitabilityReason:
        'Designed to protect dependants (such as parents) at a low monthly cost without straining your cash flow.',
      keyBenefits: [
        'High life cover relative to sample monthly outlay',
        'Optional accidental disability & critical illness rider',
        'Simple nominee payout structure',
      ],
      exclusionsSummary:
        'Standard waiting periods and policy exclusions (e.g., non-disclosure, self-inflicted injury clauses) apply as per insurer terms.',
      affordabilityTag: 'High Affordability Fit',
    },
    {
      id: 'rec-health-family',
      category: 'Family Health & Hospitalisation',
      name: 'Insurance रथ CarePlus Floater (Illustrative)',
      illustrativeCoverage: '₹10 Lakh Sum Insured',
      samplePremium: '₹920 / month (Sample)',
      premiumFrequency: 'Monthly / Annual',
      suitabilityReason:
        'Helps cushion unexpected hospital bills for you and dependent parents while preserving your monthly savings.',
      keyBenefits: [
        'Cashless hospitalisation network support',
        'Annual preventive health check-up credits',
        'No-claim bonus progression on renewals',
      ],
      exclusionsSummary:
        'Pre-existing disease waiting periods (typically 24–36 months) and specific procedure sub-limits depend on actual policy wording.',
      affordabilityTag: 'Balanced Protection',
    },
    {
      id: 'rec-income-saver',
      category: 'Protection + Disciplined Savings',
      name: 'Insurance रथ FlexiSave Goal Plan (Illustrative)',
      illustrativeCoverage: '₹25 Lakh Cover + Goal Corpus',
      samplePremium: '₹1,250 / month (Sample)',
      premiumFrequency: 'Monthly',
      suitabilityReason:
        'Combines baseline life cover with a structured savings habit if you want both protection and a medium-term milestone fund.',
      keyBenefits: [
        'Flexible premium holiday option in emergencies',
        'Guaranteed milestone tracking in dashboard',
        'Wellness streak bonus boosters (illustrative)',
      ],
      exclusionsSummary:
        'Surrender charges and lock-in conditions apply during early policy years per regulatory guidelines.',
      affordabilityTag: 'Goal-Oriented',
    },
  ],
};

export const INITIAL_LEDGER_BLOCKS: LedgerBlock[] = [
  {
    blockNumber: 10421,
    txHash: '0x7a9c...4e81f2',
    timestamp: '2026-12-26 09:14 IST',
    eventType: 'IDENTITY_VERIFIED',
    actor: 'KYC Verification Oracle (Simulated)',
    documentHash: 'sha256:9f84b2c1...d701',
    status: 'Confirmed',
  },
  {
    blockNumber: 10422,
    txHash: '0x3b12...88a4c0',
    timestamp: '2026-12-26 11:42 IST',
    eventType: 'POLICY_HASH_ANCHORED',
    actor: 'Insurance रथ Vault Engine',
    documentHash: 'sha256:4c21e9a0...33b8',
    status: 'Confirmed',
  },
  {
    blockNumber: 10423,
    txHash: '0x91ef...19d3a7',
    timestamp: '2026-12-27 14:05 IST',
    eventType: 'CONSENT_GRANTED',
    actor: 'User Consent Token #448',
    documentHash: 'sha256:e102a7b4...88f2',
    status: 'Active',
  },
];

export const INITIAL_CONSENTS: ConsentPermission[] = [
  {
    id: 'c1',
    partnerName: 'Insurer Underwriting Desk (Demo)',
    purpose: 'Illustrative policy eligibility & risk assessment',
    dataScope: 'Verified Age Band, Income Tier Hash',
    granted: true,
    lastUpdated: '27 Dec 2026',
  },
  {
    id: 'c2',
    partnerName: 'ClaimCare AI Document Verifier',
    purpose: 'Fast-track claim document checksum validation',
    dataScope: 'Hospital Bill Hash, Policy ID Token',
    granted: true,
    lastUpdated: '26 Dec 2026',
  },
  {
    id: 'c3',
    partnerName: 'Wellness Partner Step Tracker',
    purpose: 'Sync daily activity streaks for Quest Points',
    dataScope: 'Aggregated Weekly Activity Score',
    granted: false,
    lastUpdated: '20 Dec 2026',
  },
];

export const REWARD_MARKETPLACE_ITEMS: RewardItem[] = [
  {
    id: 'rw-watch',
    title: 'NoiseFit Pro Smartwatch',
    category: 'Smartwatches',
    points: 1200,
    availability: 'In Stock (Demo)',
    description: 'Track wellness metrics, heart rate & daily step goals.',
    badge: 'Popular',
    imageGradient: 'from-[#002B5C] to-[#0866B2]',
  },
  {
    id: 'rw-earbuds',
    title: 'Sony Wireless ANC Headphones',
    category: 'Electronics',
    points: 1800,
    availability: 'Limited Demo Stock',
    description: 'Crisp audio for client calls and commute focus.',
    badge: 'Top Rated',
    imageGradient: 'from-[#0866B2] to-[#00A9E8]',
  },
  {
    id: 'rw-phone',
    title: '5G Productivity Smartphone',
    category: 'Smartphones',
    points: 4500,
    availability: 'Platinum+ Tier (Demo)',
    description: 'High-efficiency mobile workstation for digital advisors.',
    badge: 'VIP Tier',
    imageGradient: 'from-[#1E1B4B] to-[#0866B2]',
  },
  {
    id: 'rw-amazon',
    title: '₹2,000 Amazon Shopping Voucher',
    category: 'Shopping Vouchers',
    points: 800,
    availability: 'Instant Digital',
    description: 'Instant digital voucher redeemable across categories.',
    imageGradient: 'from-[#0F172A] to-[#002B5C]',
  },
  {
    id: 'rw-gift',
    title: '₹1,500 Dining & Lifestyle Gift Card',
    category: 'Gift Vouchers',
    points: 650,
    availability: 'Instant Digital',
    description: 'Celebrate milestones with family dining & entertainment.',
    imageGradient: 'from-[#16A36A] to-[#0D9488]',
  },
  {
    id: 'rw-bag',
    title: 'Executive Tech Backpack',
    category: 'Lifestyle',
    points: 950,
    availability: 'In Stock (Demo)',
    description: 'Water-resistant commuter backpack for field agents.',
    imageGradient: 'from-[#1E3A8A] to-[#0866B2]',
  },
  {
    id: 'rw-travel',
    title: '₹5,000 Weekend Staycation Voucher',
    category: 'Travel',
    points: 2500,
    availability: 'Milestone Reward',
    description: 'Redeemable on curated domestic hotel & travel bookings.',
    badge: 'Milestone',
    imageGradient: 'from-[#002B5C] via-[#0866B2] to-[#00A9E8]',
  },
];

export const LEADERBOARD_AGENTS: LeaderboardAgent[] = [
  {
    rank: 1,
    name: 'Ananya Deshmukh',
    region: 'Mumbai West',
    points: 4850,
    verifiedActivities: 34,
    badge: 'Suitability Champion',
    tier: 'diamond',
  },
  {
    rank: 2,
    name: 'Rohan Kulkarni',
    region: 'Bengaluru South',
    points: 4320,
    verifiedActivities: 29,
    badge: 'Claims Hero',
    tier: 'diamond',
  },
  {
    rank: 3,
    name: 'You (Demo Agent)',
    region: 'Pune Central',
    points: 2450,
    verifiedActivities: 18,
    badge: 'Trusted Advisor',
    tier: 'platinum',
    isCurrentUser: true,
  },
  {
    rank: 4,
    name: 'Priya Nair',
    region: 'Kochi',
    points: 2180,
    verifiedActivities: 16,
    badge: 'Fast Onboarder',
    tier: 'gold',
  },
  {
    rank: 5,
    name: 'Vikramjit Singh',
    region: 'Chandigarh',
    points: 1940,
    verifiedActivities: 14,
    badge: 'Certified Learner',
    tier: 'gold',
  },
];

export const INITIAL_USER_MISSIONS: UserMission[] = [
  {
    id: 'm1',
    questType: 'SIDE QUEST',
    difficulty: 'Starter',
    title: 'Complete Your Financial Profile',
    description: 'Verify your income band, dependants, and protection adequacy.',
    points: 150,
    category: 'Protection',
    actionLabel: 'Start Quest',
    completed: true,
  },
  {
    id: 'm2',
    questType: 'FAMILY QUEST',
    difficulty: 'Heroic',
    title: 'Create Your Shared Protection Plan',
    description: 'Review nominee & shared cover settings in TogetherShield.',
    points: 200,
    category: 'Family',
    actionLabel: 'Start Quest',
    completed: false,
  },
  {
    id: 'm3',
    questType: 'DAILY QUEST',
    difficulty: 'Starter',
    title: 'Learn One Insurance Concept',
    description: 'Explore Sum Insured, Waiting Period & Exclusions in Quest AI.',
    points: 100,
    category: 'Learning',
    actionLabel: 'Start Quest',
    completed: false,
  },
  {
    id: 'm4',
    questType: 'MAIN QUEST',
    difficulty: 'Heroic',
    title: "Secure Your Family's Future",
    description: 'Complete your monthly emergency buffer & protection milestone.',
    points: 250,
    category: 'Savings',
    actionLabel: 'Start Quest',
    completed: false,
  },
  {
    id: 'm5',
    questType: 'SPECIAL QUEST',
    difficulty: 'Standard',
    title: 'Verify Your Digital Identity',
    description: 'Run a cryptographic integrity check in SecureVault.',
    points: 150,
    category: 'Security',
    actionLabel: 'Start Quest',
    completed: false,
  },
];

export const INITIAL_ACTIVE_POLICIES: ActivePolicy[] = [
  {
    id: 'pol-1',
    policyNumber: 'LQ-DEMO-88421',
    name: 'Insurance रथ Essential Term Shield (Demo)',
    category: 'Term Life',
    illustrativeCover: '₹75,00,000',
    samplePremium: '₹840 / mo',
    nextRenewal: '15 Jan 2027',
    status: 'Active',
  },
  {
    id: 'pol-2',
    policyNumber: 'LQ-DEMO-55209',
    name: 'TogetherShield Couple Protection (Demo)',
    category: 'Shared Family Cover',
    illustrativeCover: '₹50,00,000',
    samplePremium: '₹1,120 / mo',
    nextRenewal: '02 Feb 2027',
    status: 'Renewal Due Soon',
  },
];
