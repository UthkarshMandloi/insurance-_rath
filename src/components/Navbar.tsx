import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  UserCheck,
  ShieldCheck,
  Users,
  FileCheck2,
  Lock,
  Compass,
  Award,
  Bot,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, role, openLoginModal, showToast } = useApp();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#087F79]/15 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-[#174E3D] text-[#FFFDF9]/90 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/claims-ai" className="hover:text-[#F3C75B] transition-colors inline-flex items-center gap-1">
              <Phone className="w-3 h-3" />
              Customer Support (Demo: 1800-000-360)
            </Link>
            <a href="#footer-contact" className="hidden sm:inline hover:text-[#F3C75B] transition-colors">
              Contact Us
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/rewards" className="hidden md:inline hover:text-[#F3C75B] transition-colors">
              Find an Advisor
            </Link>
            <button
              onClick={() =>
                showToast(
                  'Branch Locator (Demo)',
                  'Showing 45+ digital & regional service touchpoints in prototype.',
                  'info'
                )
              }
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#F3C75B] transition-colors"
            >
              <MapPin className="w-3 h-3" />
              Branch Locator
            </button>
            <button
              onClick={openLoginModal}
              className="inline-flex items-center gap-1 font-semibold text-[#F3C75B] hover:underline"
            >
              <UserCheck className="w-3 h-3" />
              {isLoggedIn ? (role === 'agent' ? 'Agent Portal' : 'Customer Login') : 'Existing Customer Login'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-3">
          <Link to="/" className="shrink-0">
            <BrandLogo variant="full" theme="dark" />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden xl:flex items-center gap-0.5">
            <Link
              to="/"
              className={`px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${
                isActive('/') ? 'text-[#087F79] bg-[#087F79]/10' : 'text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70'
              }`}
            >
              Home
            </Link>
            <a
              href="/#why-lifequest"
              className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70 transition-colors"
            >
              About Insurance रथ
            </a>

            {/* Insurance Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                onClick={() => setProductsOpen((p) => !p)}
                className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70 inline-flex items-center gap-1"
              >
                Insurance Products
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {productsOpen && (
                <div className="absolute left-0 top-full pt-2 w-72">
                  <div className="bg-[#FFFDF9] rounded-2xl shadow-xl border border-slate-200 p-2 space-y-0.5">
                    <Link
                      to="/quest-ai"
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <Bot className="w-4 h-4 text-[#087F79] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">Quest AI Advisory</div>
                        <div className="text-xs text-slate-500">Term, Savings & Retirement guidance</div>
                      </div>
                    </Link>
                    <Link
                      to="/shared-insurance"
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <Users className="w-4 h-4 text-[#27A65A] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">TogetherShield (Proposed)</div>
                        <div className="text-xs text-slate-500">Couple & family shared protection</div>
                      </div>
                    </Link>
                    <a
                      href="/#solutions"
                      onClick={() => setProductsOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#0866B2] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">All Protection Categories</div>
                        <div className="text-xs text-slate-500">Term, Child, Retirement & ULIP</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/claims-ai"
              className={`px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${
                isActive('/claims-ai') ? 'text-[#087F79] bg-[#087F79]/10' : 'text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70'
              }`}
            >
              Claims
            </Link>

            {/* Customer Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen((p) => !p)}
                className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70 inline-flex items-center gap-1"
              >
                Customer Services
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72">
                  <div className="bg-[#FFFDF9] rounded-2xl shadow-xl border border-slate-200 p-2 space-y-0.5">
                    <Link
                      to="/dashboard"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <Sparkles className="w-4 h-4 text-[#F28B55] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">Policyholder Dashboard</div>
                        <div className="text-xs text-slate-500">Active policies, renewals & quests</div>
                      </div>
                    </Link>
                    <Link
                      to="/security"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <Lock className="w-4 h-4 text-[#0866B2] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">SecureVault Integrity</div>
                        <div className="text-xs text-slate-500">Consent & document verification</div>
                      </div>
                    </Link>
                    <Link
                      to="/claims-ai"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#087F79]/8"
                    >
                      <FileCheck2 className="w-4 h-4 text-[#27A65A] mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#174E3D]">Track / File a Claim</div>
                        <div className="text-xs text-slate-500">ClaimCare AI guided checklist</div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/rewards"
              className={`px-2.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${
                isActive('/rewards') ? 'text-[#087F79] bg-[#087F79]/10' : 'text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70'
              }`}
            >
              Rewards
            </Link>

            <a
              href="/#footer-contact"
              className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#174E3D] hover:bg-slate-100/70 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => navigate('/explore-world')}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold text-[#087F79] border border-[#087F79]/30 hover:bg-[#087F79]/8 transition-colors inline-flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#933FBA]" />
              EXPLORE Insurance रथ
            </button>
            <button
              onClick={() => navigate('/quest-ai')}
              className="px-4 py-2 rounded-xl text-xs font-extrabold text-[#174E3D] bg-gradient-to-r from-[#F3C75B] to-[#F28B55] hover:opacity-95 shadow-sm transition-all"
            >
              GET PROTECTED
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="xl:hidden p-2 rounded-xl text-[#174E3D] hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-[#FFFDF9] px-4 py-4 space-y-1.5 shadow-xl max-h-[80vh] overflow-y-auto">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#174E3D] hover:bg-[#087F79]/8">
            Home
          </Link>
          <Link to="/explore-world" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#933FBA] hover:bg-[#933FBA]/8">
            <Compass className="w-4 h-4" /> Explore Insurance रथ World (3D Islands)
          </Link>
          <Link to="/quest-ai" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            <Bot className="w-4 h-4 text-[#087F79]" /> Quest AI – Insurance Advisor
          </Link>
          <Link to="/shared-insurance" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            <Users className="w-4 h-4 text-[#27A65A]" /> TogetherShield – Shared Protection
          </Link>
          <Link to="/claims-ai" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            <FileCheck2 className="w-4 h-4 text-[#087F79]" /> ClaimCare AI – Claims & Tracking
          </Link>
          <Link to="/security" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            <Lock className="w-4 h-4 text-[#0866B2]" /> SecureVault – Document Integrity
          </Link>
          <Link to="/rewards" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            <Award className="w-4 h-4 text-[#F28B55]" /> Insurance रथ Rewards & QuestPartner
          </Link>
          <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#087F79]/8">
            Policyholder Dashboard
          </Link>

          <div className="pt-3 flex flex-col gap-2 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileOpen(false);
                openLoginModal();
              }}
              className="w-full py-2.5 rounded-xl text-sm font-bold border border-[#087F79]/30 text-[#174E3D]"
            >
              Existing Customer Login / Role Switch
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate('/quest-ai');
              }}
              className="w-full py-2.5 rounded-xl text-sm font-extrabold text-[#174E3D] bg-gradient-to-r from-[#F3C75B] to-[#F28B55]"
            >
              GET PROTECTED
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
