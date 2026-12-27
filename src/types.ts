export type UserRole = 'customer' | 'agent';

export type MembershipTierId = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';

export interface MembershipTier {
  id: MembershipTierId;
  name: string;
  minXP: number;
  nextTierXP: number | null;
  gradient: string;
  accentColor: string;
  benefits: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  unlocked: boolean;
  category: 'Protection' | 'Family' | 'Savings' | 'Claims' | 'Wellness' | 'Security';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning';
}

export interface SuccessCelebrationData {
  title: string;
  subtitle: string;
  xpEarned?: number;
  pointsDelta?: number;
  updatedBalance?: number;
  referenceId?: string;
  unlockedAchievement?: string;
  showConfetti?: boolean;
  isChestReward?: boolean;
}

export type QuestType =
  | 'MAIN QUEST'
  | 'SIDE QUEST'
  | 'DAILY QUEST'
  | 'SPECIAL QUEST'
  | 'FAMILY QUEST';

export interface WorldRegion {
  id: 'protection' | 'savings' | 'wealth' | 'wellness' | 'rewards';
  name: string;
  subtitle: string;
  description: string;
  progress: number;
  missionsCount: number;
  rewardHighlight: string;
  route: string;
  ctaLabel: string;
  gradient: string;
  accent: string;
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
  category:
    | 'Electronics'
    | 'Smartwatches'
    | 'Smartphones'
    | 'Gift Vouchers'
    | 'Shopping Vouchers'
    | 'Lifestyle'
    | 'Travel';
  points: number;
  availability: string;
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
  tier: MembershipTierId;
  isCurrentUser?: boolean;
}

export interface CustomerLeaderboardEntry {
  rank: number;
  name: string;
  initials: string;
  xp: number;
  tier: MembershipTierId;
  avatarColor: string;
  isCurrentUser?: boolean;
}

export interface UserMission {
  id: string;
  questType: QuestType;
  difficulty: 'Starter' | 'Standard' | 'Heroic';
  title: string;
  description: string;
  points: number;
  category: 'Protection' | 'Family' | 'Learning' | 'Savings' | 'Security' | 'Wellness';
  actionLabel: string;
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
