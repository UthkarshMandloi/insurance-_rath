import React, { createContext, useContext, useState, useCallback } from 'react';
import { ToastMessage, UserMission, UserRole, RewardItem } from '../types';
import { INITIAL_USER_MISSIONS } from '../data/mockData';

interface AppContextValue {
  isLoggedIn: boolean;
  role: UserRole;
  userName: string;
  userPoints: number;
  agentPoints: number;
  missions: UserMission[];
  toasts: ToastMessage[];
  isLoginModalOpen: boolean;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  toggleMission: (id: string) => void;
  redeemAgentReward: (item: RewardItem) => boolean;
  addAgentActivityPoints: (points: number, reason: string) => void;
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [role, setRole] = useState<UserRole>('customer');
  const [userPoints, setUserPoints] = useState(1450);
  const [agentPoints, setAgentPoints] = useState(2450);
  const [missions, setMissions] = useState<UserMission[]>(INITIAL_USER_MISSIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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
        'Demo role updated across Insurance रथ.',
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
      setMissions((prev) =>
        prev.map((m) => {
          if (m.id !== id) return m;
          const nextCompleted = !m.completed;
          setUserPoints((pts) => (nextCompleted ? pts + m.points : Math.max(0, pts - m.points)));
          showToast(
            nextCompleted ? `Mission Completed (+${m.points} pts)` : 'Mission Marked Pending',
            m.title,
            nextCompleted ? 'success' : 'info'
          );
          return { ...m, completed: nextCompleted };
        })
      );
    },
    [showToast]
  );

  const redeemAgentReward = useCallback(
    (item: RewardItem) => {
      if (agentPoints < item.points) {
        showToast(
          'Insufficient Demo Points',
          `You need ${item.points - agentPoints} more points to redeem ${item.title}.`,
          'warning'
        );
        return false;
      }
      setAgentPoints((pts) => pts - item.points);
      showToast(
        'Reward Redeemed (Demo)',
        `${item.title} redeemed for ${item.points} Quest Points.`,
        'success'
      );
      return true;
    },
    [agentPoints, showToast]
  );

  const addAgentActivityPoints = useCallback(
    (points: number, reason: string) => {
      setAgentPoints((pts) => pts + points);
      showToast(`+${points} Verified Activity Points`, reason, 'success');
    },
    [showToast]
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
        toasts,
        isLoginModalOpen,
        loginAs,
        logout,
        switchRole,
        openLoginModal: () => setIsLoginModalOpen(true),
        closeLoginModal: () => setIsLoginModalOpen(false),
        toggleMission,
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
