import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  AchievementItem,
  RewardItem,
  SuccessCelebrationData,
  ToastMessage,
  UserMission,
  UserRole,
} from '../types';
import { INITIAL_ACHIEVEMENTS, INITIAL_USER_MISSIONS } from '../data/mockData';

interface AppContextValue {
  isLoggedIn: boolean;
  role: UserRole;
  userName: string;
  userPoints: number;
  agentPoints: number;
  missions: UserMission[];
  achievements: AchievementItem[];
  toasts: ToastMessage[];
  isLoginModalOpen: boolean;
  celebration: SuccessCelebrationData | null;
  soundEnabled: boolean;
  toggleSound: () => void;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  triggerCelebration: (data: SuccessCelebrationData) => void;
  closeCelebration: () => void;
  toggleMission: (id: string) => void;
  unlockAchievement: (id: string) => string | undefined;
  redeemAgentReward: (item: RewardItem) => string | null;
  addAgentActivityPoints: (points: number, reason: string) => void;
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99]; // C5, E5, G5
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.06, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.26);
    });
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [role, setRole] = useState<UserRole>('customer');
  const [userPoints, setUserPoints] = useState(1450);
  const [agentPoints, setAgentPoints] = useState(2450);
  const [missions, setMissions] = useState<UserMission[]>(INITIAL_USER_MISSIONS);
  const [achievements, setAchievements] = useState<AchievementItem[]>(INITIAL_ACHIEVEMENTS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [celebration, setCelebration] = useState<SuccessCelebrationData | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, type: 'success' | 'info' | 'warning' = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const triggerCelebration = useCallback(
    (data: SuccessCelebrationData) => {
      setCelebration(data);
      if (soundEnabled) {
        playGentleChime();
      }
    },
    [soundEnabled]
  );

  const closeCelebration = useCallback(() => {
    setCelebration(null);
  }, []);

  const unlockAchievement = useCallback(
    (id: string): string | undefined => {
      let unlockedTitle: string | undefined;
      setAchievements((prev) =>
        prev.map((a) => {
          if (a.id === id && !a.unlocked) {
            unlockedTitle = a.title;
            return { ...a, unlocked: true };
          }
          return a;
        })
      );
      return unlockedTitle;
    },
    []
  );

  const loginAs = useCallback(
    (selectedRole: UserRole) => {
      setIsLoggedIn(true);
      setRole(selectedRole);
      setIsLoginModalOpen(false);
      showToast(
        selectedRole === 'customer' ? 'Signed in as Demo Member' : 'Signed in as QuestPartner Agent',
        selectedRole === 'customer'
          ? 'Exploring Aarav Sharma’s Financial Wellness Dashboard.'
          : 'Exploring Demo Agent Rewards & Leaderboard.',
        'info'
      );
    },
    [showToast]
  );

  const switchRole = useCallback(
    (newRole: UserRole) => {
      setIsLoggedIn(true);
      setRole(newRole);
      showToast(
        `Switched to ${newRole === 'customer' ? 'Member View' : 'Agent View'}`,
        'Demo role updated across LIFEQUEST 360°.',
        'info'
      );
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    showToast('Signed out of Demo Session', 'Click Login / Get Started anytime to re-enter.', 'info');
  }, [showToast]);

  const toggleMission = useCallback(
    (id: string) => {
      const target = missions.find((m) => m.id === id);
      if (!target) return;

      const nextCompleted = !target.completed;
      const updatedBalance = nextCompleted
        ? userPoints + target.points
        : Math.max(0, userPoints - target.points);

      setUserPoints(updatedBalance);
      setMissions((prev) =>
        prev.map((m) => (m.id === id ? { ...m, completed: nextCompleted } : m))
      );

      if (nextCompleted) {
        let unlockedTitle: string | undefined;
        if (target.category === 'Savings') unlockedTitle = unlockAchievement('ach-3');
        if (target.category === 'Learning') unlockedTitle = unlockAchievement('ach-5');
        if (target.category === 'Security') unlockedTitle = unlockAchievement('ach-6');

        triggerCelebration({
          title: 'Successfully Completed!',
          subtitle: target.title,
          xpEarned: target.points,
          updatedBalance,
          unlockedAchievement: unlockedTitle,
          showConfetti: true,
        });
        showToast(`+${target.points} XP Earned`, target.title, 'success');
      } else {
        showToast('Quest Marked Pending', target.title, 'info');
      }
    },
    [missions, userPoints, unlockAchievement, triggerCelebration, showToast]
  );

  const redeemAgentReward = useCallback(
    (item: RewardItem): string | null => {
      if (agentPoints < item.points) {
        showToast(
          'Insufficient Demo Points',
          `You need ${item.points - agentPoints} more points to redeem ${item.title}.`,
          'warning'
        );
        return null;
      }
      const nextBalance = agentPoints - item.points;
      const refId = `LQ-RWD-${Math.floor(100000 + Math.random() * 900000)}`;
      setAgentPoints(nextBalance);
      triggerCelebration({
        title: 'Reward Chest Unlocked!',
        subtitle: `${item.title} has been claimed in your demo account.`,
        pointsDelta: -item.points,
        updatedBalance: nextBalance,
        referenceId: refId,
        showConfetti: true,
        isChestReward: true,
      });
      return refId;
    },
    [agentPoints, showToast, triggerCelebration]
  );

  const addAgentActivityPoints = useCallback(
    (points: number, reason: string) => {
      const nextBalance = agentPoints + points;
      setAgentPoints(nextBalance);
      if (soundEnabled) playGentleChime();
      showToast(`+${points} XP Earned!`, `${reason} • Balance: ${nextBalance.toLocaleString()} pts`, 'success');
    },
    [agentPoints, soundEnabled, showToast]
  );

  const userName = role === 'customer' ? 'Aarav Sharma' : 'Demo Agent (Pune Central)';

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        role,
        userName,
        userPoints,
        agentPoints,
        missions,
        achievements,
        toasts,
        isLoginModalOpen,
        celebration,
        soundEnabled,
        toggleSound,
        loginAs,
        logout,
        switchRole,
        openLoginModal: () => setIsLoginModalOpen(true),
        closeLoginModal: () => setIsLoginModalOpen(false),
        triggerCelebration,
        closeCelebration,
        toggleMission,
        unlockAchievement,
        redeemAgentReward,
        addAgentActivityPoints,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
