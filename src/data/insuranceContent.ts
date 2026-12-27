export interface InsuranceSolutionItem {
  id: string;
  category: string;
  title: string;
  image: string;
  description: string;
  benefits: string[];
  badge: string;
  isProposedConcept?: boolean;
  route: string;
}

export interface KnowledgeArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  content: string[];
}

export interface FAQItem {
  q: string;
  a: string;
}

export const INSURANCE_SOLUTIONS: InsuranceSolutionItem[] = [
  {
    id: 'term-life',
    category: 'Term Life Insurance',
    title: 'Pure Income & Family Protection',
    image: '/assets/young-professional.jpg',
    description:
      'High-sum-assured life cover designed to replace lost household income and safeguard dependants against outstanding liabilities.',
    benefits: [
      'High coverage relative to sample monthly outlay',
      'Optional accidental & critical illness riders',
      'Flexible payout structures (lump sum or monthly income)',
    ],
    badge: 'Illustrative Category',
    route: '/quest-ai',
  },
  {
    id: 'family-protection',
    category: 'Family Protection',
    title: 'TogetherShield Shared Cover Concept',
    image: '/assets/couple-protection.jpg',
    description:
      'A proposed dual-member protection arrangement allowing couples and eligible family members to coordinate coverage under one shield.',
    benefits: [
      'Unified visibility of household protection gaps',
      'Clear nominee & beneficiary designation rules',
      'Expandable modular family coverage concept',
    ],
    badge: 'Proposed Innovation',
    isProposedConcept: true,
    route: '/shared-insurance',
  },
  {
    id: 'savings-oriented',
    category: 'Savings-Oriented Insurance',
    title: 'Goal-Linked Protection & Reserves',
    image: '/assets/advisor-family.jpg',
    description:
      'Combines baseline life protection with disciplined long-term savings milestones to build an emergency or goal corpus.',
    benefits: [
      'Structured savings habit alongside life cover',
      'Income-adaptive milestone tracking in your dashboard',
      'Transparent illustration of lock-in & surrender terms',
    ],
    badge: 'Illustrative Category',
    route: '/quest-ai',
  },
  {
    id: 'retirement',
    category: 'Retirement Planning',
    title: 'Post-Work Income Continuity',
    image: '/assets/retirement-lifestyle.jpg',
    description:
      'Helps build a predictable retirement corpus and annuity-style income stream so your golden years remain financially independent.',
    benefits: [
      'Long-horizon compounding discipline',
      'Inflation-aware corpus adequacy checks',
      'Spouse continuity options per policy terms',
    ],
    badge: 'Illustrative Category',
    route: '/quest-ai',
  },
  {
    id: 'child-future',
    category: 'Child Future Planning',
    title: 'Education & Milestone Protection',
    image: '/assets/hero-family.jpg',
    description:
      'Designed to protect your child’s higher education and life milestones even if an unforeseen event affects the earning parent.',
    benefits: [
      'Waiver-of-premium concept on parent’s covered event',
      'Milestone-aligned payout scheduling',
      'Dedicated savings progress tracker',
    ],
    badge: 'Illustrative Category',
    route: '/quest-ai',
  },
  {
    id: 'investment-linked',
    category: 'Investment-Linked Insurance',
    title: 'Market-Linked Growth + Life Cover',
    image: '/assets/fantasy-world.jpg',
    description:
      'Pairs life insurance protection with market-linked fund choices for long-term wealth creation, subject to market risks.',
    benefits: [
      'Choice of equity, balanced, or debt allocation',
      'Long-term wealth horizon (minimum 5-year lock-in)',
      'Clear disclosure of charges & market risk',
    ],
    badge: 'Illustrative Category',
    route: '/quest-ai',
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'term-insurance',
    category: 'Protection Basics',
    readTime: '3 min read',
    title: 'Understanding Term Insurance',
    summary:
      'Why pure term cover is the most cost-effective foundation for protecting dependants.',
    content: [
      'Term life insurance provides pure financial protection for a fixed policy period (for example, 20 to 40 years). If a covered event occurs during the term, the insurer pays the Sum Assured to the designated nominee.',
      'Because there is no investment or maturity component in pure term plans, premiums are significantly lower than endowment or market-linked plans—making high cover (such as 10–15× annual income) accessible even on modest salaries.',
    ],
  },
  {
    id: 'how-much-cover',
    category: 'Coverage Planning',
    readTime: '4 min read',
    title: 'How Much Life Cover Do You Need?',
    summary:
      'A practical framework using income replacement, outstanding loans, and family goals.',
    content: [
      'A widely used starting benchmark is 10× to 15× your annual income, adjusted upwards for outstanding home or education loans and major future responsibilities such as children’s college tuition.',
      'Subtract existing liquid savings and any current personal life cover to estimate your net protection gap. Use our Coverage Calculator above for an illustrative estimate.',
    ],
  },
  {
    id: 'insurance-vs-savings',
    category: 'Financial Clarity',
    readTime: '3 min read',
    title: 'Insurance vs Savings',
    summary:
      'Understanding when to separate pure risk protection from emergency and wealth savings.',
    content: [
      'Insurance transfers catastrophic financial risk (loss of income or major hospitalisation) away from your family. Savings and investments build liquidity and long-term wealth.',
      'Quest AI recommends securing your essential term and health protection first—while keeping premiums comfortable—before allocating additional surplus to long-term savings goals.',
    ],
  },
  {
    id: 'policy-exclusions',
    category: 'Policy Literacy',
    readTime: '4 min read',
    title: 'Understanding Policy Exclusions',
    summary:
      'Key waiting periods, non-disclosure rules, and clauses to check before buying.',
    content: [
      'Every insurance contract specifies waiting periods (commonly 24–36 months for pre-existing conditions in health policies) and standard exclusions such as non-disclosure of material health facts.',
      'Reading the Benefit Illustration and Policy Wordings carefully ensures your family never faces surprises during a claim.',
    ],
  },
  {
    id: 'file-claim',
    category: 'Claims Readiness',
    readTime: '3 min read',
    title: 'How to File an Insurance Claim',
    summary:
      'Step-by-step preparation checklist to reduce claim settlement delays.',
    content: [
      'Promptly intimate the insurer with the policy number and event details. Keep KYC, hospital discharge summaries, itemized bills, or official certificates organised.',
      'ClaimCare AI helps policyholders and nominees verify document completeness before submission—while final claim assessment always remains with the insurer.',
    ],
  },
  {
    id: 'young-families',
    category: 'Family Planning',
    readTime: '4 min read',
    title: 'Financial Planning for Young Families',
    summary:
      'Balancing emergency funds, shared couple protection, and child milestones.',
    content: [
      'Young couples often juggle rent or EMIs, supporting ageing parents, and planning for children. Start with a 3–6 month emergency buffer, personal term cover, and family health protection.',
      'Conceptual innovations like TogetherShield explore how dual-income households can view and coordinate their protection under a single unified dashboard.',
    ],
  },
];

export const DEMO_TESTIMONIALS = [
  {
    name: 'Aarav & Meera S. (Illustrative Demo Profile)',
    city: 'Pune, Maharashtra',
    role: 'Salaried Couple • TogetherShield Demo',
    quote:
      '“Using Quest AI and the coverage calculator helped us see how much cover we actually needed without overcommitting our monthly budget.”',
  },
  {
    name: 'Priya N. (Illustrative Demo Profile)',
    city: 'Kochi, Kerala',
    role: 'QuestPartner Advisor Demo',
    quote:
      '“Rewarding verified customer education and claims support—instead of pushing expensive plans—builds genuine long-term trust with families.”',
  },
  {
    name: 'Rohan K. (Illustrative Demo Profile)',
    city: 'Bengaluru, Karnataka',
    role: 'First-Time Policyholder Demo',
    quote:
      '“Having plain-language policy explanations, SecureVault consent controls, and ClaimCare checklists in one place removes the confusion around insurance.”',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'Is LIFEQUEST 360° an officially launched SBI Life product?',
    a: 'No. LIFEQUEST 360° is a proposed conceptual prototype developed for SBI Life IdeationX. All insurance products, premiums, benefits, rewards, and Web3 integrations shown here are illustrative and subject to insurer and regulatory approval.',
  },
  {
    q: 'Are the coverage calculator and Quest AI estimates official insurance quotations?',
    a: 'No. Coverage estimates and sample premiums are purely educational illustrations based on general rules of thumb. Final eligibility, underwriting, and actual premiums depend on the insurer’s official assessment.',
  },
  {
    q: 'Does SecureVault store Aadhaar numbers or medical records on a public blockchain?',
    a: 'Never. Sensitive personal information, Aadhaar numbers, and medical records are never placed on a public blockchain. SecureVault demonstrates encrypted off-chain storage paired with simulated cryptographic hashes and consent tokens.',
  },
  {
    q: 'Can ClaimCare AI approve or settle insurance claims?',
    a: 'No. ClaimCare AI guides policyholders and nominees through document checklists and submission preparation. Actual claim verification, approval, and settlement remain solely with the insurer.',
  },
  {
    q: 'How does the QuestPartner Agent Rewards system prevent mis-selling?',
    a: 'QuestPartner is designed around suitability-first principles—linking illustrative points to verified customer education, appropriate onboarding, claims assistance, and compliance training, subject to insurer governance and IRDAI regulations.',
  },
];
