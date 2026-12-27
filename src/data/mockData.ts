import {
  ActivePolicy,
  ConsentPermission,
  IncomeJourneyTier,
  InsuranceRecommendation,
  LeaderboardAgent,
  LedgerBlock,
  RewardItem,
  UserMission,
} from '../types';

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
    description: 'Track wellness metrics, heart rate & daily step goals.',
    badge: 'Popular',
    imageGradient: 'from-[#002B5C] to-[#0866B2]',
  },
  {
    id: 'rw-earbuds',
    title: 'Sony Wireless ANC Earbuds',
    category: 'Electronics',
    points: 1800,
    description: 'Crisp audio for client calls and commute focus.',
    badge: 'Top Rated',
    imageGradient: 'from-[#0866B2] to-[#00A9E8]',
  },
  {
    id: 'rw-amazon',
    title: '₹2,000 Amazon Shopping Voucher',
    category: 'Shopping Vouchers',
    points: 800,
    description: 'Instant digital voucher redeemable across categories.',
    imageGradient: 'from-[#0F172A] to-[#002B5C]',
  },
  {
    id: 'rw-gift',
    title: '₹1,500 Dining & Lifestyle Gift Card',
    category: 'Gift Vouchers',
    points: 650,
    description: 'Celebrate milestones with family dining & entertainment.',
    imageGradient: 'from-[#16A36A] to-[#0D9488]',
  },
  {
    id: 'rw-bag',
    title: 'Executive Tech Backpack',
    category: 'Lifestyle',
    points: 950,
    description: 'Water-resistant commuter backpack for field agents.',
    imageGradient: 'from-[#1E3A8A] to-[#0866B2]',
  },
  {
    id: 'rw-travel',
    title: '₹5,000 Weekend Staycation Voucher',
    category: 'Travel',
    points: 2500,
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
  },
  {
    rank: 2,
    name: 'Rohan Kulkarni',
    region: 'Bengaluru South',
    points: 4320,
    verifiedActivities: 29,
    badge: 'Claims Hero',
  },
  {
    rank: 3,
    name: 'You (Demo Agent)',
    region: 'Pune Central',
    points: 2450,
    verifiedActivities: 18,
    badge: 'Trusted Advisor',
    isCurrentUser: true,
  },
  {
    rank: 4,
    name: 'Priya Nair',
    region: 'Kochi',
    points: 2180,
    verifiedActivities: 16,
    badge: 'Fast Onboarder',
  },
  {
    rank: 5,
    name: 'Vikramjit Singh',
    region: 'Chandigarh',
    points: 1940,
    verifiedActivities: 14,
    badge: 'Certified Learner',
  },
];

export const INITIAL_USER_MISSIONS: UserMission[] = [
  {
    id: 'm1',
    title: 'Review your insurance coverage.',
    description: 'Check if your current protection matches your monthly income and dependants.',
    points: 150,
    category: 'Protection',
    completed: true,
  },
  {
    id: 'm2',
    title: 'Complete your emergency savings goal.',
    description: 'Set aside your monthly emergency buffer target in the Savings Tracker.',
    points: 200,
    category: 'Savings',
    completed: false,
  },
  {
    id: 'm3',
    title: 'Learn 5 insurance terms.',
    description: 'Explore Sum Insured, Nominee, Waiting Period, Rider & Grace Period in Quest AI.',
    points: 100,
    category: 'Learning',
    completed: false,
  },
  {
    id: 'm4',
    title: 'Complete a wellness challenge.',
    description: 'Log 7,500+ daily steps for 5 consecutive days to boost your Wellness Score.',
    points: 150,
    category: 'Wellness',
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
