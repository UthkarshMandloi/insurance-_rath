import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#174E3D] via-[#087F79] to-[#174E3D] text-[#FFFDF9] pt-12 pb-24 md:pb-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#F3C75B]">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-lg tracking-tight">Insurance रथ</div>
                <div className="text-xs text-sky-200/80">Protect. Save. Grow. Play. Earn.</div>
              </div>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              A gamified financial wellness and intelligent insurance ecosystem prototype proposed for{' '}
              <span className="text-white font-medium">SBI Life IdeationX</span>.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-3">
              Core Innovations
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/quest-ai" className="hover:text-white transition-colors">
                  Quest AI Assistant
                </Link>
              </li>
              <li>
                <Link to="/shared-insurance" className="hover:text-white transition-colors">
                  TogetherShield Shared Cover
                </Link>
              </li>
              <li>
                <Link to="/security" className="hover:text-white transition-colors">
                  SecureVault Web3 Ledger
                </Link>
              </li>
              <li>
                <Link to="/claims-ai" className="hover:text-white transition-colors">
                  ClaimCare AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300 mb-3">
              Ecosystem Portals
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Member Wellness Dashboard
                </Link>
              </li>
              <li>
                <Link to="/rewards" className="hover:text-white transition-colors">
                  QuestPartner Agent Rewards
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 space-y-3">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed">
            <strong className="text-white">Prototype Disclaimer:</strong> Insurance रथ is a proposed
            conceptual prototype developed for ideation purposes. All insurance products, features,
            benefits, premiums, rewards and integrations are illustrative and subject to insurer
            approval, applicable regulations and product terms. Not an officially launched SBI Life
            product.
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>Insurance रथ | Protect. Save. Grow. Play. Earn.</span>
            <span>Interactive IdeationX Prototype • Demo Data Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
