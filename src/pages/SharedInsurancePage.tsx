import React, { useState } from 'react';
import { Users, Shield, HeartHandshake, Sparkles, Info, UserPlus, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TogetherShieldIllustration } from '../components/illustrations/VisualAssets';

const COVERAGE_OPTIONS = ['₹25 Lakh', '₹50 Lakh', '₹75 Lakh', '₹1 Crore'];

export const SharedInsurancePage: React.FC = () => {
  const { showToast, triggerCelebration, userPoints } = useApp();
  const [member1Name, setMember1Name] = useState('Aarav Sharma');
  const [member2Added, setMember2Added] = useState(true);
  const [member2Name, setMember2Name] = useState('Meera Sharma');
  const [relationship, setRelationship] = useState('Spouse / Partner');
  const [coverageAmount, setCoverageAmount] = useState('₹50 Lakh');
  const [beneficiaryRule, setBeneficiaryRule] = useState(
    'Surviving Partner / Designated Policy Beneficiary'
  );
  const [simulatedMember, setSimulatedMember] = useState<1 | 2 | null>(null);
  const [expandFamily, setExpandFamily] = useState(false);

  const handleSimulate = (member: 1 | 2) => {
    if (member === 2 && !member2Added) {
      showToast('Add Member 2 First', 'Enable Member 2 to simulate a covered event.', 'warning');
      return;
    }
    setSimulatedMember(member);
    showToast(
      `Simulated Covered Event: Member ${member}`,
      'Review illustrative benefit determination below.',
      'info'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <TogetherShieldIllustration className="w-16 h-16 shrink-0 hidden sm:block" />
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0866B2]/10 text-[#0866B2] text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Feature 04 • Proposed Product Innovation
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
              TogetherShield – One Plan. Shared Protection.
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              A conceptual shared insurance arrangement designed for couples and families—bringing
              two eligible members under one unified protection shield.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Shield Connection Banner */}
      <div className="bg-gradient-to-br from-[#002B5C] via-[#0866B2] to-[#00A9E8] rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Member 1 Card */}
          <div
            className={`rounded-2xl p-5 border transition-all ${
              simulatedMember === 1
                ? 'bg-white text-[#002B5C] border-white shadow-xl scale-[1.02]'
                : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
              Member 1 • Primary Member
            </span>
            <h3 className="text-lg font-extrabold mt-1">{member1Name}</h3>
            <p className="text-xs opacity-80 mt-1">Status: Registered (Demo)</p>
            <button
              onClick={() => handleSimulate(1)}
              className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                simulatedMember === 1
                  ? 'bg-[#0866B2] text-white'
                  : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
            >
              Simulate Covered Event (M1)
            </button>
          </div>

          {/* Center Shared Shield Visual */}
          <div className="flex flex-col items-center text-center space-y-2 py-2">
            <div className="w-20 h-20 rounded-3xl bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center shadow-inner">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-sky-100">
              Shared Protection Shield
            </div>
            <div className="text-2xl font-extrabold">{coverageAmount}</div>
            <p className="text-[11px] text-sky-100/90 max-w-xs">
              Illustrative Shared Arrangement • Subject to Policy Terms
            </p>
          </div>

          {/* Member 2 Card */}
          <div
            className={`rounded-2xl p-5 border transition-all ${
              simulatedMember === 2
                ? 'bg-white text-[#002B5C] border-white shadow-xl scale-[1.02]'
                : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
              Member 2 • {relationship}
            </span>
            {member2Added ? (
              <>
                <h3 className="text-lg font-extrabold mt-1">{member2Name}</h3>
                <p className="text-xs opacity-80 mt-1">Status: Linked Under Shield</p>
                <button
                  onClick={() => handleSimulate(2)}
                  className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                    simulatedMember === 2
                      ? 'bg-[#0866B2] text-white'
                      : 'bg-white/20 hover:bg-white/30 text-white'
                  }`}
                >
                  Simulate Covered Event (M2)
                </button>
              </>
            ) : (
              <div className="py-3">
                <p className="text-sm font-semibold mb-3">No second member linked yet.</p>
                <button
                  onClick={() => {
                    setMember2Added(true);
                    triggerCelebration({
                      title: 'Member Linked to Shield!',
                      subtitle: `${member2Name} (${relationship}) is now connected under ${coverageAmount} Shared Protection.`,
                      xpEarned: 100,
                      updatedBalance: userPoints + 100,
                      showConfetti: false,
                    });
                  }}
                  className="w-full py-2 rounded-xl bg-white text-[#002B5C] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  Add Partner / Member 2
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Simulation Outcome Explanation */}
      {simulatedMember && (
        <div className="bg-white rounded-2xl border-2 border-[#0866B2] p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-[#0866B2] font-bold text-sm">
            <HeartHandshake className="w-5 h-5" />
            Illustrative Event Simulation: Member {simulatedMember} (
            {simulatedMember === 1 ? member1Name : member2Name})
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            If a covered event affects{' '}
            <strong>{simulatedMember === 1 ? member1Name : member2Name}</strong> under this
            illustrative <strong>{coverageAmount}</strong> shared protection arrangement, the
            applicable benefit is evaluated against the{' '}
            <strong>{beneficiaryRule}</strong> designation and the exact policy contract terms.
          </p>
          <p className="text-xs text-slate-500">
            Note: Not every shared policy pays the affected person directly—benefit recipients
            (e.g., surviving partner, nominee, or joint holder) and payout conditions depend strictly
            on the insurer’s approved policy wording and covered event type.
          </p>
        </div>
      )}

      {/* Simulator Controls & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-5">
          <h2 className="text-lg font-bold text-[#002B5C]">Configure Shared Protection Simulator</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Member 1 (Primary)
              </label>
              <input
                type="text"
                value={member1Name}
                onChange={(e) => setMember1Name(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0866B2]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Member 2 (Partner)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  disabled={!member2Added}
                  value={member2Name}
                  onChange={(e) => setMember2Name(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0866B2] disabled:bg-slate-50"
                />
                <button
                  onClick={() => setMember2Added((prev) => !prev)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0866B2] hover:bg-[#F4F8FC]"
                >
                  {member2Added ? 'Remove' : 'Add'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Relationship
              </label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#0866B2]"
              >
                <option>Spouse / Partner</option>
                <option>Co-earning Sibling</option>
                <option>Parent & Adult Child</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#002B5C] mb-1.5">
                Beneficiary Setting
              </label>
              <select
                value={beneficiaryRule}
                onChange={(e) => setBeneficiaryRule(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#0866B2]"
              >
                <option>Surviving Partner / Designated Policy Beneficiary</option>
                <option>Named Family Nominee</option>
                <option>Split Nominee Allocation (Per Contract)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#002B5C] mb-2">
              Illustrative Shared Coverage Amount
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {COVERAGE_OPTIONS.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setCoverageAmount(amt)}
                  className={`py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                    coverageAmount === amt
                      ? 'bg-[#0866B2] text-white border-[#0866B2]'
                      : 'bg-white text-[#002B5C] border-slate-200 hover:border-[#0866B2]/50'
                  }`}
                >
                  {amt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Coverage Overview & Expandable Family Concept */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-[#002B5C]">Shared Protection Summary</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Covered Members</span>
                <span className="font-bold text-[#002B5C]">
                  {member2Added ? '2 Members Linked' : '1 Member Only'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Illustrative Cover</span>
                <span className="font-bold text-[#0866B2]">{coverageAmount}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Beneficiary Rule</span>
                <span className="font-bold text-[#002B5C] text-right max-w-[58%]">
                  {beneficiaryRule}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#F4F8FC] rounded-3xl border border-[#0866B2]/20 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#0866B2]" />
                <h3 className="text-sm font-bold text-[#002B5C]">
                  Expandable Family Coverage Concept
                </h3>
              </div>
              <button
                onClick={() => setExpandFamily((prev) => !prev)}
                className="text-xs font-bold text-[#0866B2] hover:underline"
              >
                {expandFamily ? 'Hide' : 'Explore'}
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Designed to scale as households grow—allowing eligible dependants (children or
              elderly parents) to be added under modular riders if approved by the insurer.
            </p>
            {expandFamily && (
              <div className="pt-2 space-y-1.5 text-xs text-[#002B5C]">
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                  Modular Child Education & Protection Rider (Conceptual)
                </p>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A]" />
                  Dependent Parents Health Top-Up Module (Conceptual)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <span>
          <strong>Proposed Product Innovation Disclaimer:</strong> TogetherShield is presented as a
          proposed conceptual product innovation for SBI Life IdeationX. Not every insurer
          currently offers this exact structure. Actual product design, underwriting, benefit
          triggers, and payouts require insurer and regulatory approval.
        </span>
      </div>
    </div>
  );
};
