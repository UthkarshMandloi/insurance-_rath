import React, { useState } from 'react';
import {
  FileCheck2,
  Upload,
  CheckCircle2,
  Circle,
  Bot,
  Info,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ClaimCareIllustration } from '../components/illustrations/VisualAssets';

type ClaimType = 'health' | 'death' | 'other';

const CLAIM_CONFIG: Record<
  ClaimType,
  {
    label: string;
    docs: string[];
    steps: string[];
    nextAction: string;
  }
> = {
  health: {
    label: 'Health-Related Claim',
    docs: [
      'Completed Claim Form (Part A & B)',
      'Hospital Discharge Summary',
      'Itemized Final Hospital Bill & Payment Receipts',
      'Diagnostic & Lab Reports',
      'Policyholder Photo ID & Bank Cancel Cheque',
    ],
    steps: [
      'Intimate the insurer within the policy timeline (emergency or planned).',
      'Collect itemized bills and discharge summary from the hospital.',
      'Verify document checksums in SecureVault before submission.',
      'Submit packet for insurer medical & policy review.',
    ],
    nextAction: 'Upload or select your Discharge Summary & Hospital Bill to run pre-check.',
  },
  death: {
    label: 'Death Claim',
    docs: [
      'Claimant Statement / Death Claim Form',
      'Official Municipal Death Certificate',
      'Original Policy Document / e-Policy Reference',
      'Nominee KYC (Photo ID, Address Proof, Bank Details)',
      'Medical Cause Certificate / Hospital Records (if applicable)',
    ],
    steps: [
      'Nominee initiates claim intimation with Policy ID.',
      'Gather official Death Certificate and Nominee KYC.',
      'ClaimCare AI checks completeness to reduce back-and-forth delays.',
      'Insurer claims team reviews and processes per policy contract.',
    ],
    nextAction: 'Confirm Nominee KYC & Death Certificate readiness in the checklist.',
  },
  other: {
    label: 'Maturity / Other Policy Claim',
    docs: [
      'Policy Payout / Maturity Discharge Form',
      'Policyholder KYC & PAN Reference',
      'Bank Account Verification (Cancelled Cheque / Passbook)',
      'e-Policy Bond Reference',
    ],
    steps: [
      'Verify maturity or milestone due date on your policy.',
      'Confirm updated bank details and KYC.',
      'Submit payout request for insurer verification.',
    ],
    nextAction: 'Confirm bank account details match the policyholder name.',
  },
};

const TIMELINE_STAGES = [
  'Claim Initiated',
  'Documents Submitted',
  'Verification',
  'Insurer Review',
  'Decision',
];

export const ClaimCarePage: React.FC = () => {
  const { showToast, triggerCelebration, unlockAchievement, userPoints } = useApp();
  const [claimType, setClaimType] = useState<ClaimType | null>(null);
  const [policyId, setPolicyId] = useState('LQ-DEMO-88421');
  const [description, setDescription] = useState('');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [uploadedDemoDocs, setUploadedDemoDocs] = useState<string[]>([]);
  const [timelineStage, setTimelineStage] = useState(1); // 0 to 4

  const activeConfig = claimType ? CLAIM_CONFIG[claimType] : null;

  const handleSelectClaimType = (type: ClaimType) => {
    setClaimType(type);
    setCheckedDocs({});
    setTimelineStage(1);
    showToast('ClaimCare AI Updated', `Loaded checklist for ${CLAIM_CONFIG[type].label}.`, 'info');
  };

  const handleToggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const handleDemoUpload = (docName: string) => {
    if (!uploadedDemoDocs.includes(docName)) {
      setUploadedDemoDocs((prev) => [...prev, docName]);
      setTimelineStage((prev) => Math.max(prev, 2));
      showToast('Demo Document Attached', `${docName} validated for demo packet.`, 'success');
    }
  };

  const handleAdvanceDemoStage = () => {
    setTimelineStage((prev) => {
      const next = prev < TIMELINE_STAGES.length - 1 ? prev + 1 : 0;
      if (next === TIMELINE_STAGES.length - 1) {
        const unlocked = unlockAchievement('ach-4');
        triggerCelebration({
          title: 'Demo Claim Workflow Complete!',
          subtitle: `Policy ${policyId || 'LQ-DEMO-88421'} reached Decision stage in simulation.`,
          xpEarned: 150,
          updatedBalance: userPoints + 150,
          referenceId: `CLM-${Math.floor(10000 + Math.random() * 90000)}`,
          unlockedAchievement: unlocked,
          showConfetti: false,
        });
      } else {
        showToast('Demo Claim Status Updated', `Stage: ${TIMELINE_STAGES[next]} (Demo Data)`, 'info');
      }
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <ClaimCareIllustration className="w-16 h-16 shrink-0 hidden sm:block" />
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0866B2]/10 text-[#0866B2] text-xs font-bold mb-2">
              <FileCheck2 className="w-3.5 h-3.5" />
              Feature 03 • AI Claims Preparation & Tracking
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              ClaimCare AI – Claims Without Confusion.
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Guided claim preparation, document checklists, and transparent milestone tracking.
            </p>
          </div>
        </div>
        <span className="self-start md:self-auto px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
          Demo Tracking Data Only
        </span>
      </div>

      {/* Claim Tracking Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-base font-bold text-[#002B5C]">
              Live Claim Tracking Timeline (Demo Policy: {policyId || 'LQ-DEMO-88421'})
            </h2>
            <p className="text-xs text-slate-500">
              Simulated statuses for demonstration. Actual claim decisions remain with the insurer.
            </p>
          </div>
          <button
            onClick={handleAdvanceDemoStage}
            className="px-4 py-2 rounded-xl bg-[#F4F8FC] text-[#0866B2] hover:bg-[#0866B2] hover:text-white text-xs font-bold transition-colors self-start sm:self-auto"
          >
            Simulate Next Stage →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {TIMELINE_STAGES.map((stage, idx) => {
            const completed = idx <= timelineStage;
            const current = idx === timelineStage;
            return (
              <div
                key={stage}
                className={`p-3.5 rounded-2xl border transition-all flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 ${
                  current
                    ? 'border-[#0866B2] bg-[#F4F8FC] shadow-xs'
                    : completed
                    ? 'border-[#16A36A]/40 bg-[#16A36A]/5'
                    : 'border-slate-200 bg-white opacity-65'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    completed ? 'bg-[#16A36A] text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#002B5C]">{stage}</p>
                  <p className="text-[11px] text-slate-500">
                    {current ? 'Current Demo Status' : completed ? 'Completed' : 'Pending'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Conversational Assistant + Interactive Form & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Conversational Claims Assistant */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#002B5C] to-[#0866B2] text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#002B5C]">ClaimCare AI Assistant</h3>
              <p className="text-[11px] text-slate-500">Guided Step-by-Step Support</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-end">
              <div className="bg-[#0866B2] text-white px-4 py-2.5 rounded-2xl rounded-tr-xs max-w-[85%]">
                I need help filing a claim.
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-[#F4F8FC] border border-slate-200/70 text-[#0F172A] px-4 py-2.5 rounded-2xl rounded-tl-xs max-w-[90%]">
                I can guide you through it. Is this a <strong>death claim</strong>,{' '}
                <strong>health-related claim</strong>, or <strong>another policy claim</strong>?
              </div>
            </div>
          </div>

          {/* Claim Type Buttons */}
          <div className="grid grid-cols-1 gap-2 pt-1">
            {(
              [
                ['health', 'Health-Related Claim'],
                ['death', 'Death Claim'],
                ['other', 'Maturity / Other Policy Claim'],
              ] as [ClaimType, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => handleSelectClaimType(key)}
                className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                  claimType === key
                    ? 'border-[#0866B2] bg-[#F4F8FC] text-[#0866B2]'
                    : 'border-slate-200 text-[#002B5C] hover:border-[#0866B2]/50'
                }`}
              >
                <span>{label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ))}
          </div>

          {activeConfig && (
            <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-[#0866B2]/20 space-y-2.5">
              <p className="text-xs font-bold text-[#002B5C]">
                Step-by-Step Process ({activeConfig.label})
              </p>
              <ol className="space-y-1.5 text-xs text-slate-700 list-decimal list-inside">
                {activeConfig.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <div className="pt-2 border-t border-slate-200/80 flex items-start gap-2 text-xs text-[#0866B2] font-semibold">
                <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Expected Next Action: {activeConfig.nextAction}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Policy Details, Demo Upload & Document Checklist */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Demo Policy ID
              </label>
              <input
                type="text"
                value={policyId}
                onChange={(e) => setPolicyId(e.target.value)}
                placeholder="e.g. LQ-DEMO-88421"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0866B2]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Selected Claim Type
              </label>
              <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700">
                {activeConfig ? activeConfig.label : 'Select a type on the left'}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
              Describe the Claim Event (Demo Input)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe the hospitalisation, event date, or policy milestone..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0866B2]"
            />
          </div>

          {/* Demo Document Upload */}
          <div>
            <p className="text-xs font-bold text-[#002B5C] mb-2">
              Attach Sample / Demo Documents
            </p>
            <div className="flex flex-wrap gap-2">
              {['Sample_Discharge_Summary.pdf', 'Sample_Hospital_Bill.pdf', 'Sample_KYC_Token.pdf'].map(
                (doc) => {
                  const attached = uploadedDemoDocs.includes(doc);
                  return (
                    <button
                      key={doc}
                      onClick={() => handleDemoUpload(doc)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors ${
                        attached
                          ? 'bg-[#16A36A]/10 border-[#16A36A] text-[#16A36A]'
                          : 'bg-slate-50 border-slate-200 text-[#002B5C] hover:border-[#0866B2]'
                      }`}
                    >
                      {attached ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                      {doc}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Checklist */}
          <div>
            <p className="text-xs font-bold text-[#002B5C] mb-2">
              Required Document Checklist
            </p>
            {activeConfig ? (
              <div className="space-y-2">
                {activeConfig.docs.map((doc) => {
                  const checked = !!checkedDocs[doc];
                  return (
                    <button
                      key={doc}
                      onClick={() => handleToggleDoc(doc)}
                      className={`w-full p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-3 transition-colors ${
                        checked
                          ? 'bg-[#16A36A]/5 border-[#16A36A]/40 text-[#002B5C]'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                      )}
                      <span>{doc}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-xs text-slate-500">
                Choose a claim type in the ClaimCare AI Assistant panel to load your tailored
                document checklist.
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              <strong>Important Notice:</strong> ClaimCare AI guides users and helps prepare claim
              submissions. It does not independently approve, guarantee, or settle insurance claims.
              Actual claim decisions remain with the insurer.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
