import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer
      id="footer-contact"
      className="bg-gradient-to-br from-[#174E3D] via-[#087F79] to-[#174E3D] text-[#FFFDF9] pt-10 pb-20 md:pb-8 mt-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          <div className="space-y-4">
            <BrandLogo variant="full" theme="light" />
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              A next-generation financial wellness and life protection ecosystem prototype proposed
              for SBI Life IdeationX—combining trustworthy advisory, digital security, and
              gamified engagement.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F3C75B] mb-3">
              Insurance & Innovations
            </h4>
            <ul className="space-y-2 text-sm text-white/85">
              <li><Link to="/quest-ai" className="hover:text-[#F3C75B] transition-colors">Quest AI Protection Guide</Link></li>
              <li><Link to="/shared-insurance" className="hover:text-[#F3C75B] transition-colors">TogetherShield Shared Cover</Link></li>
              <li><Link to="/security" className="hover:text-[#F3C75B] transition-colors">SecureVault Consent Ledger</Link></li>
              <li><Link to="/claims-ai" className="hover:text-[#F3C75B] transition-colors">ClaimCare AI Assistant</Link></li>
              <li><Link to="/explore-world" className="hover:text-[#F3C75B] transition-colors">Explore Insurance रथ 3D World</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F3C75B] mb-3">
              Customer Services
            </h4>
            <ul className="space-y-2 text-sm text-white/85">
              <li><Link to="/dashboard" className="hover:text-[#F3C75B] transition-colors">Policyholder Dashboard</Link></li>
              <li><Link to="/claims-ai" className="hover:text-[#F3C75B] transition-colors">File & Track a Claim</Link></li>
              <li><Link to="/rewards" className="hover:text-[#F3C75B] transition-colors">Insurance रथ Rewards & Advisors</Link></li>
              <li><a href="/#knowledge-centre" className="hover:text-[#F3C75B] transition-colors">Knowledge Centre</a></li>
              <li><a href="/#faq-section" className="hover:text-[#F3C75B] transition-colors">FAQs & Governance</a></li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm text-white/85">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F3C75B] mb-3">
              Support & Contact (Demo)
            </h4>
            <p className="flex items-center gap-2 text-xs">
              <Phone className="w-4 h-4 text-[#F3C75B] shrink-0" />
              Toll-Free Demo Desk: 1800-000-360
            </p>
            <p className="flex items-center gap-2 text-xs">
              <Mail className="w-4 h-4 text-[#F3C75B] shrink-0" />
              support-demo@insurancerath.example
            </p>
            <p className="flex items-start gap-2 text-xs">
              <MapPin className="w-4 h-4 text-[#F3C75B] shrink-0 mt-0.5" />
              IdeationX Conceptual Prototype • Mumbai & Bengaluru Hubs
            </p>
          </div>
        </div>

        <div className="pt-6 space-y-3">
          <div className="p-4 rounded-2xl bg-black/20 border border-white/10 text-xs text-white/80 leading-relaxed">
            <strong className="text-[#F3C75B]">Regulatory & Prototype Disclaimer:</strong> Insurance रथ
            is a proposed conceptual prototype developed for ideation purposes. All insurance
            products, features, benefits, illustrative premiums, coverage estimates, rewards, and
            Web3 simulations are demonstrative only and subject to insurer underwriting, official
            policy terms, and applicable IRDAI regulations. Not an officially launched SBI Life
            product.
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
            <span>Insurance रथ | Protect. Save. Grow. Play. Earn.</span>
            <span>Prototype Demonstration • Mock Data Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
