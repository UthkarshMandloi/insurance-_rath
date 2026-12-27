import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  Menu,
  X,
  ChevronDown,
  Bot,
  FileCheck2,
  LayoutDashboard,
  Users,
  Lock,
  Award,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, role, openLoginModal } = useApp();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#087F79]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#087F79] via-[#27A65A] to-[#78C94A] flex items-center justify-center text-[#FFFDF9] shadow-sm group-hover:shadow-md transition-shadow">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#174E3D]">
                  Insurance <span className="text-[#087F79]">रथ</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#087F79]/10 text-[#087F79] border border-[#087F79]/20">
                  IdeationX Concept
                </span>
              </div>
              <span className="text-[10px] text-slate-500 leading-none hidden sm:block">
                Proposed for SBI Life IdeationX
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'text-[#0866B2] bg-[#F4F8FC]'
                  : 'text-slate-600 hover:text-[#002B5C] hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* Explore World Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setFeaturesOpen(true)}
              onMouseLeave={() => setFeaturesOpen(false)}
            >
              <button
                onClick={() => setFeaturesOpen((prev) => !prev)}
                className={`px-3 py-2 rounded-xl text-sm font-medium inline-flex items-center gap-1 transition-colors ${
                  ['/shared-insurance', '/security', '/claims-ai'].includes(location.pathname)
                    ? 'text-[#0866B2] bg-[#F4F8FC]'
                    : 'text-slate-600 hover:text-[#002B5C] hover:bg-slate-50'
                }`}
              >
                Explore World
                <ChevronDown className="w-4 h-4" />
              </button>

              {featuresOpen && (
                <div className="absolute left-0 top-full pt-2 w-72">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 p-2">
                    <Link
                      to="/shared-insurance"
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4F8FC] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center shrink-0 mt-0.5">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#002B5C]">TogetherShield</div>
                        <div className="text-xs text-slate-500">Shared couple & family cover</div>
                      </div>
                    </Link>
                    <Link
                      to="/security"
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4F8FC] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center shrink-0 mt-0.5">
                        <Lock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#002B5C]">SecureVault</div>
                        <div className="text-xs text-slate-500">Web3 consent & doc integrity</div>
                      </div>
                    </Link>
                    <Link
                      to="/claims-ai"
                      onClick={() => setFeaturesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F4F8FC] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center shrink-0 mt-0.5">
                        <FileCheck2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#002B5C]">ClaimCare AI</div>
                        <div className="text-xs text-slate-500">Guided claims preparation</div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/dashboard"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/dashboard')
                  ? 'text-[#0866B2] bg-[#F4F8FC]'
                  : 'text-slate-600 hover:text-[#002B5C] hover:bg-slate-50'
              }`}
            >
              My Journey
            </Link>

            <Link
              to="/quest-ai"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/quest-ai')
                  ? 'text-[#0866B2] bg-[#F4F8FC]'
                  : 'text-slate-600 hover:text-[#002B5C] hover:bg-slate-50'
              }`}
            >
              Quest AI
            </Link>

            <Link
              to="/rewards"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                isActive('/rewards')
                  ? 'text-[#0866B2] bg-[#F4F8FC]'
                  : 'text-slate-600 hover:text-[#002B5C] hover:bg-slate-50'
              }`}
            >
              Rewards
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={openLoginModal}
              className="px-3.5 py-2 rounded-xl text-sm font-semibold text-[#002B5C] hover:bg-slate-100 transition-colors"
            >
              {isLoggedIn ? (role === 'agent' ? 'Agent Demo' : 'Member Demo') : 'Login / Get Started'}
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#FFFDF9] bg-gradient-to-r from-[#087F79] to-[#27A65A] hover:opacity-95 shadow-sm transition-all inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#F3C75B]" />
              Experience Demo
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-[#002B5C] hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
              isActive('/') ? 'bg-[#F4F8FC] text-[#0866B2]' : 'text-[#002B5C]'
            }`}
          >
            Home
          </Link>
          <div className="pt-1 pb-1 px-3.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Explore Features
          </div>
          <Link
            to="/quest-ai"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <Bot className="w-4 h-4 text-[#0866B2]" />
            Quest AI – Insurance Assistant
          </Link>
          <Link
            to="/claims-ai"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <FileCheck2 className="w-4 h-4 text-[#0866B2]" />
            ClaimCare AI – Claims Assistant
          </Link>
          <Link
            to="/shared-insurance"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <Users className="w-4 h-4 text-[#0866B2]" />
            TogetherShield – Shared Insurance
          </Link>
          <Link
            to="/security"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <Lock className="w-4 h-4 text-[#0866B2]" />
            SecureVault – Web3 Security
          </Link>
          <Link
            to="/rewards"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <Award className="w-4 h-4 text-[#0866B2]" />
            QuestPartner – Agent Rewards
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F4F8FC]"
          >
            <LayoutDashboard className="w-4 h-4 text-[#0866B2]" />
            User Dashboard
          </Link>

          <div className="pt-3 flex flex-col gap-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileOpen(false);
                openLoginModal();
              }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold border border-slate-200 text-[#002B5C]"
            >
              Login / Switch Demo Role
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate('/quest-ai');
              }}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#002B5C] to-[#0866B2]"
            >
              Explore Insurance रथ
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
