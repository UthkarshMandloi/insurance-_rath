export type UserRole = 'customer' | 'agent';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning';
}

export interface IncomeJourneyTier {
  id: string;
  label: string;
  monthlyRange: string;
  suggestedCover: string;
  monthlyAllocation: string;
  savingsGoal: string;
  recommendedFocus: string;
  pillars: {
    protect: string;
    save: string;
    grow: string;
    rewardPoints: string;
  };
}

export interface InsuranceRecommendation {
  id: string;
  category: string;
  name: string;
  illustrativeCoverage: string;
  samplePremium: string;
  premiumFrequency: string;
  suitabilityReason: string;
  keyBenefits: string[];
  exclusionsSummary: string;
  affordabilityTag: string;
}

export interface LedgerBlock {
  blockNumber: number;
  txHash: string;
  timestamp: string;
  eventType: 'IDENTITY_VERIFIED' | 'CONSENT_GRANTED' | 'POLICY_HASH_ANCHORED' | 'CLAIM_DOC_VERIFIED';
  actor: string;
  documentHash: string;
  status: 'Confirmed' | 'Active';
}

export interface ConsentPermission {
  id: string;
  partnerName: string;
  purpose: string;
  dataScope: string;
  granted: boolean;
  lastUpdated: string;
}

export interface RewardItem {
  id: string;
  title: string;
  category: 'Electronics' | 'Smartwatches' | 'Gift Vouchers' | 'Shopping Vouchers' | 'Lifestyle' | 'Travel';
  points: number;
  description: string;
  badge?: string;
  imageGradient: string;
}

export interface LeaderboardAgent {
  rank: number;
  name: string;
  region: string;
  points: number;
  verifiedActivities: number;
  badge: string;
  isCurrentUser?: boolean;
}

export interface UserMission {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'Protection' | 'Savings' | 'Learning' | 'Wellness';
  completed: boolean;
}

export interface ActivePolicy {
  id: string;
  policyNumber: string;
  name: string;
  category: string;
  illustrativeCover: string;
  samplePremium: string;
  nextRenewal: string;
  status: 'Active' | 'Renewal Due Soon';
}
