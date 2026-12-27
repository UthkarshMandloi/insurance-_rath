import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, User, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const LoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, loginAs, role, isLoggedIn, logout } = useApp();
  const navigate = useNavigate();

  const handleSelectRole = (selectedRole: 'customer' | 'agent') => {
    loginAs(selectedRole);
    navigate(selectedRole === 'customer' ? '/dashboard' : '/rewards');
  };

  return (
    <AnimatePresence>
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002B5C]/45 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={closeLoginModal}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F8FC] border border-[#0866B2]/20 text-[#0866B2] text-xs font-semibold mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Interactive Prototype Demo Access
            </div>

            <h2 className="text-2xl font-bold text-[#002B5C]">
              Choose Your Insurance रथ Role
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Switch seamlessly between a Policyholder Member and a QuestPartner Agent to explore the full ecosystem. No real credentials required.
            </p>

            <div className="grid grid-cols-1 gap-3.5 mt-6">
              <button
                onClick={() => handleSelectRole('customer')}
                className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-4 group ${
                  isLoggedIn && role === 'customer'
                    ? 'border-[#0866B2] bg-[#F4F8FC]'
                    : 'border-slate-200 hover:border-[#0866B2]/60 hover:bg-slate-50'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#002B5C] to-[#0866B2] text-white flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#002B5C]">Customer / Member Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-[#0866B2] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    View protection overview, wellness score ring, savings progress, active demo policies, and complete missions.
                  </p>
                </div>
              </button>

              <button
                onClick={() => handleSelectRole('agent')}
                className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-4 group ${
                  isLoggedIn && role === 'agent'
                    ? 'border-[#16A36A] bg-[#16A36A]/5'
                    : 'border-slate-200 hover:border-[#16A36A]/60 hover:bg-slate-50'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#16A36A] to-[#0866B2] text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#002B5C]">QuestPartner Agent Portal</span>
                    <ArrowRight className="w-4 h-4 text-[#16A36A] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Track verified service points, view the monthly leaderboard, and redeem illustrative rewards in the marketplace.
                  </p>
                </div>
              </button>
            </div>

            {isLoggedIn && (
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Currently active: <strong className="text-[#002B5C]">{role === 'customer' ? 'Member View' : 'Agent View'}</strong></span>
                <button
                  onClick={() => {
                    logout();
                    closeLoginModal();
                  }}
                  className="text-rose-600 hover:underline font-medium"
                >
                  Sign out of Demo
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
