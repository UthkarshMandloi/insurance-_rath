import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Bot, Users, Lock, LayoutDashboard } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const items = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/quest-ai', label: 'Quest AI', icon: Bot },
    { to: '/shared-insurance', label: 'Shared', icon: Users },
    { to: '/security', label: 'Vault', icon: Lock },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#087F79]/15 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(8,127,121,0.08)]">
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[11px] font-medium transition-colors ${
              active ? 'text-[#087F79] bg-[#087F79]/10' : 'text-slate-500'
            }`}
          >
            <Icon className={`w-4 h-4 ${active ? 'text-[#087F79]' : 'text-slate-400'}`} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
