import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Link2,
  Eye,
  Info,
  X,
  Loader2,
} from 'lucide-react';
import { INITIAL_CONSENTS, INITIAL_LEDGER_BLOCKS } from '../data/mockData';
import { ConsentPermission, LedgerBlock } from '../types';
import { useApp } from '../context/AppContext';
import { SecureVaultIllustration } from '../components/illustrations/VisualAssets';
import { motion } from 'framer-motion';

export const SecureVaultPage: React.FC = () => {
  const { showToast, triggerCelebration, unlockAchievement, userPoints } = useApp();
  const [blocks, setBlocks] = useState<LedgerBlock[]>(INITIAL_LEDGER_BLOCKS);
  const [consents, setConsents] = useState<ConsentPermission[]>(INITIAL_CONSENTS);
  const [isVerifying, setIsVerifying] = useState(false);
  const [lastVerifiedHash, setLastVerifiedHash] = useState<string | null>(null);
  const [ledgerModalOpen, setLedgerModalOpen] = useState(false);

  const securityScore = 90 + consents.filter((c) => c.granted).length * 2 + (lastVerifiedHash ? 4 : 0);

  const handleVerifyDocument = () => {
    if (isVerifying) return;
    setIsVerifying(true);
    setTimeout(() => {
      const nextBlockNum = blocks[blocks.length - 1].blockNumber + 1;
      const randomHex = Math.random().toString(16).slice(2, 8);
      const newHash = `sha256:8d4f${randomHex}...a91c`;
      const newBlock: LedgerBlock = {
        blockNumber: nextBlockNum,
        txHash: `0x${randomHex}...7e2b91`,
        timestamp: '2026-12-27 22:10 IST',
        eventType: 'CLAIM_DOC_VERIFIED',
        actor: 'SecureVault Hash Verifier',
        documentHash: newHash,
        status: 'Confirmed',
      };
      setBlocks((prev) => [...prev, newBlock]);
      setLastVerifiedHash(newHash);
      setIsVerifying(false);
      const unlockedTitle = unlockAchievement('ach-6');
      triggerCelebration({
        title: 'Document Integrity Verified!',
        subtitle: `Cryptographic checksum ${newHash} anchored in simulated Block #${nextBlockNum}.`,
        xpEarned: 150,
        updatedBalance: userPoints + 150,
        referenceId: `VER-${nextBlockNum}`,
        unlockedAchievement: unlockedTitle,
        showConfetti: false,
      });
    }, 900);
  };

  const toggleConsent = (id: string) => {
    setConsents((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const next = !c.granted;
        showToast(
          next ? 'Consent Permission Granted' : 'Consent Permission Revoked',
          `${c.partnerName} (${c.dataScope})`,
          next ? 'success' : 'info'
        );
        return { ...c, granted: next, lastUpdated: '27 Dec 2026' };
      })
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <SecureVaultIllustration className="w-16 h-16 shrink-0 hidden sm:block" />
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0866B2]/10 text-[#0866B2] text-xs font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              Feature 02 • Privacy-First Web3 Security Architecture
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              Insurance रथ SecureVault – Your Data. Your Control.
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Encrypted off-chain storage combined with simulated blockchain consent tokens and
              cryptographic document hashes for verifiable auditability.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleVerifyDocument}
            disabled={isVerifying}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#002B5C] to-[#0866B2] text-white text-sm font-semibold shadow-sm hover:opacity-95 inline-flex items-center gap-2 disabled:opacity-70"
          >
            {isVerifying ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileCheck className="w-4 h-4" />
            )}
            {isVerifying ? 'Verifying Hash...' : 'Verify Document'}
          </button>
          <button
            onClick={() => setLedgerModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#002B5C] text-sm font-semibold hover:bg-slate-50 inline-flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-[#0866B2]" />
            View Security Ledger
          </button>
        </div>
      </div>

      {/* 5 Status Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">1. Identity Verification</p>
          <p className="text-lg font-extrabold text-[#16A36A] mt-1 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Verified
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">2. Policy Doc Integrity</p>
          <p className="text-lg font-extrabold text-[#16A36A] mt-1 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Verified
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">3. Consent Management</p>
          <p className="text-lg font-extrabold text-[#0866B2] mt-1">
            Active ({consents.filter((c) => c.granted).length}/{consents.length})
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <p className="text-xs text-slate-500 font-medium">4. Ledger Events</p>
          <p className="text-lg font-extrabold text-[#002B5C] mt-1">{blocks.length} Blocks</p>
        </div>
        <div className="bg-gradient-to-br from-[#002B5C] to-[#0866B2] rounded-2xl p-4 text-white shadow-xs">
          <p className="text-xs text-sky-200 font-medium">5. Digital Security Score</p>
          <p className="text-2xl font-extrabold mt-1">{Math.min(100, securityScore)} / 100</p>
        </div>
      </div>

      {/* Scanning Line Animation while verifying */}
      {isVerifying && (
        <div className="relative overflow-hidden rounded-2xl bg-[#002B5C] text-white p-5 border border-[#00A9E8]/40">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#00A9E8]/40 to-transparent pointer-events-none"
          />
          <div className="relative flex items-center gap-3 text-sm font-semibold">
            <Loader2 className="w-5 h-5 animate-spin text-[#00A9E8]" />
            <span>Computing SHA-256 checksum & anchoring consent token (Simulated)...</span>
          </div>
        </div>
      )}

      {/* Verification Success Banner */}
      {lastVerifiedHash && (
        <div className="bg-[#16A36A]/10 border border-[#16A36A]/30 rounded-2xl p-4 flex items-center gap-3 text-sm text-[#002B5C]">
          <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0" />
          <div>
            <strong>Verification Successful (Simulated):</strong> Document hash{' '}
            <code className="px-1.5 py-0.5 rounded bg-white text-xs font-mono">
              {lastVerifiedHash}
            </code>{' '}
            matched encrypted off-chain storage without exposing personal data.
          </div>
        </div>
      )}

      {/* Visual Connected Blockchain Ledger + Consent Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Blockchain Ledger */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#002B5C]">
                Simulated Consent & Verification Ledger
              </h2>
              <p className="text-xs text-slate-500">
                Only cryptographic hashes & consent metadata—zero PII stored on-chain.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {blocks.map((block, index) => (
              <div key={block.blockNumber} className="relative">
                <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-lg bg-[#002B5C] text-white text-[11px] font-bold">
                        Block #{block.blockNumber}
                      </span>
                      <span className="text-xs font-bold text-[#0866B2]">{block.eventType}</span>
                    </div>
                    <p className="text-xs text-slate-600">{block.actor}</p>
                    <p className="text-[11px] font-mono text-slate-500">
                      Tx: {block.txHash} • Hash: {block.documentHash}
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#16A36A]/15 text-[#16A36A] text-[11px] font-bold">
                      {block.status}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">{block.timestamp}</p>
                  </div>
                </div>
                {index < blocks.length - 1 && (
                  <div className="flex justify-center py-1">
                    <Link2 className="w-4 h-4 text-[#0866B2]/50 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Consent Management */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#002B5C]">Consent Permissions</h2>
            <p className="text-xs text-slate-500">
              Control which ecosystem modules can verify your encrypted attributes.
            </p>
          </div>

          <div className="space-y-3">
            {consents.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl border border-slate-200/80 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#002B5C]">{c.partnerName}</p>
                  <p className="text-xs text-slate-600">{c.purpose}</p>
                  <p className="text-[11px] text-slate-400">Scope: {c.dataScope}</p>
                </div>
                <button
                  onClick={() => toggleConsent(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-colors ${
                    c.granted
                      ? 'bg-[#16A36A]/15 text-[#16A36A] hover:bg-[#16A36A]/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c.granted ? 'Active' : 'Revoked'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security & Architecture Distinction */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <span>
          <strong>Privacy & Prototype Distinction:</strong> Sensitive personal information,
          insurance documents, Aadhaar numbers, and medical records are{' '}
          <strong>never stored on a public blockchain</strong>. This prototype simulates
          off-chain encrypted storage paired with illustrative cryptographic hashes and consent
          records—not a live blockchain integration.
        </span>
      </div>

      {/* Security Ledger Modal */}
      {ledgerModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#002B5C]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setLedgerModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#002B5C] mb-1">
              Full Security Audit Ledger (Simulated)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Sample transaction hashes and timestamps demonstrating consent & integrity auditability.
            </p>
            <div className="space-y-2.5">
              {blocks.map((b) => (
                <div key={b.blockNumber} className="p-3.5 rounded-xl bg-[#F4F8FC] border border-slate-200 text-xs">
                  <div className="flex justify-between font-bold text-[#002B5C]">
                    <span>#{b.blockNumber} — {b.eventType}</span>
                    <span>{b.timestamp}</span>
                  </div>
                  <p className="font-mono text-slate-600 mt-1">Tx Hash: {b.txHash}</p>
                  <p className="font-mono text-slate-500">Doc Hash: {b.documentHash}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
