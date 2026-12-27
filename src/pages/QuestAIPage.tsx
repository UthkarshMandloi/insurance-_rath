import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  User,
  Sparkles,
  CheckCircle2,
  Scale,
  BookOpen,
  RotateCcw,
  Info,
  X,
  Send,
} from 'lucide-react';
import { SAMPLE_RECOMMENDATIONS } from '../data/mockData';
import { InsuranceRecommendation } from '../types';
import { useApp } from '../context/AppContext';
import { QuestAIIllustration } from '../components/illustrations/VisualAssets';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

interface QuestionStep {
  key: 'income' | 'dependants' | 'age' | 'occupation' | 'existing' | 'goal';
  prompt: string;
  options: string[];
}

const QUESTION_FLOW: QuestionStep[] = [
  {
    key: 'income',
    prompt:
      "Hi! I'm Quest AI, your personal insurance guide. Let's find affordable protection that fits your real life. What's your monthly income?",
    options: ['₹15,000–₹30,000', '₹30,000–₹50,000', '₹50,000–₹1,00,000', '₹1,00,000+'],
  },
  {
    key: 'dependants',
    prompt: 'Great! Are you financially responsible for anyone (dependants)?',
    options: ['Parents', 'Spouse & Children', 'Parents + Spouse', 'Just Myself'],
  },
  {
    key: 'age',
    prompt: 'Got it. Which age bracket are you in? (This helps estimate illustrative affordability.)',
    options: ['21–28 years', '29–35 years', '36–45 years', '46+ years'],
  },
  {
    key: 'occupation',
    prompt: 'What best describes your occupation and income stability?',
    options: ['Salaried Professional', 'Self-Employed / Business', 'Gig / Freelancer', 'Homemaker / Student'],
  },
  {
    key: 'existing',
    prompt: 'Do you already have any existing life or health insurance coverage?',
    options: ['No existing cover', 'Only employer health cover', 'Basic personal term plan', 'Both life & health cover'],
  },
  {
    key: 'goal',
    prompt: 'Finally, what is your primary financial priority right now?',
    options: [
      'Affordable family protection',
      'Medical emergency buffer',
      'Protection + disciplined savings',
      'Understanding policy basics first',
    ],
  },
];

const SIMPLE_TERMS = [
  {
    term: 'Sum Insured / Cover',
    meaning: 'The maximum illustrative payout amount the policy can provide when a covered event occurs.',
  },
  {
    term: 'Waiting Period',
    meaning: 'An initial period after buying a policy during which certain conditions (like pre-existing illnesses) are not yet covered.',
  },
  {
    term: 'Nominee / Beneficiary',
    meaning: 'The person(s) designated in the policy contract to receive eligible claim benefits.',
  },
  {
    term: 'Exclusions',
    meaning: 'Specific situations or conditions listed in the policy wording that are not covered.',
  },
];

export const QuestAIPage: React.FC = () => {
  const { showToast, triggerCelebration, userPoints } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init-1', sender: 'ai', text: QUESTION_FLOW[0].prompt },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [learnMoreItem, setLearnMoreItem] = useState<InsuranceRecommendation | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const recommendations = SAMPLE_RECOMMENDATIONS.affordable_family;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSelectOption = (option: string) => {
    if (isTyping) return;
    const currentStep = QUESTION_FLOW[stepIndex];
    const nextAnswers = { ...answers, [currentStep.key]: option };
    setAnswers(nextAnswers);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: option },
    ]);

    setIsTyping(true);
    setTimeout(() => {
      const nextIdx = stepIndex + 1;
      if (nextIdx < QUESTION_FLOW.length) {
        let bridge = '';
        if (currentStep.key === 'dependants') {
          bridge = `Understood (${option}). Let's make sure any recommendation stays well within your comfort budget. `;
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: bridge + QUESTION_FLOW[nextIdx].prompt,
          },
        ]);
        setStepIndex(nextIdx);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-done-${Date.now()}`,
            sender: 'ai',
            text: `Thank you! Based on your ${nextAnswers.income || 'selected'} income, ${
              nextAnswers.dependants || 'family'
            } responsibilities, and goal (${option}), I've curated 3 illustrative, affordability-first categories below. Notice I have NOT pushed expensive plans—we start with essential protection you can comfortably sustain.`,
          },
        ]);
        setShowRecommendations(true);
        showToast('Quest AI Recommendations Ready', 'Scroll below to compare illustrative options.', 'success');
      }
      setIsTyping(false);
    }, 650);
  };

  const handleCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed || isTyping) return;
    setCustomInput('');
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: trimmed }]);
    setIsTyping(true);
    setTimeout(() => {
      const lower = trimmed.toLowerCase();
      let reply =
        "Great question! In simple terms, Quest AI always checks affordability first—typically keeping essential protection within a comfortable fraction of monthly income—and explains exclusions clearly before you decide.";
      if (lower.includes('term') || lower.includes('life')) {
        reply =
          'Pure Term Life insurance focuses purely on protecting your dependants if something happens to you, which is why it offers higher illustrative cover at a much lower sample monthly cost than investment-linked plans.';
      } else if (lower.includes('exclusion') || lower.includes('waiting')) {
        reply =
          'Exclusions are situations a policy does not cover (like certain pre-existing conditions during an initial waiting period). Always review the official policy wording before purchasing.';
      } else if (lower.includes('premium') || lower.includes('frequency')) {
        reply =
          'Premium frequency can usually be Monthly, Quarterly, or Annual depending on the insurer’s product rules. Annual modes sometimes lower total outlay, while monthly modes help cash-flow.';
      }
      setMessages((prev) => [...prev, { id: `ai-${Date.now()}`, sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 600);
  };

  const handleReset = () => {
    setStepIndex(0);
    setAnswers({});
    setMessages([{ id: 'init-1', sender: 'ai', text: QUESTION_FLOW[0].prompt }]);
    setShowRecommendations(false);
    setCompareIds([]);
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) {
        showToast('Compare up to 2 options', 'Deselect one option to compare another.', 'info');
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedItems = recommendations.filter((r) => compareIds.includes(r.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0866B2]/10 text-[#0866B2] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Feature 01 • Conversational Insurance Advisor
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002B5C]">
            Quest AI – Your Personal Insurance Guide
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Affordability-first guidance that adapts to your income, dependants, and goals—without
            sales pressure.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start md:self-auto px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-[#002B5C] hover:bg-slate-50 inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Restart Conversation
        </button>
      </div>

      {/* Main Chat + Sidebar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col h-[560px] sm:h-[600px] overflow-hidden">
          {/* Chat Header */}
          <div className="px-5 py-3.5 border-b border-slate-100 bg-[#F4F8FC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <QuestAIIllustration className="w-10 h-10 shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#002B5C]">Quest AI</p>
                <p className="text-[11px] text-[#16A36A] font-semibold">
                  ● Suitability & Affordability Mode
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              Step {Math.min(stepIndex + 1, QUESTION_FLOW.length)} of {QUESTION_FLOW.length}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 ${
                  msg.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.sender === 'ai'
                      ? 'bg-[#0866B2]/10 text-[#0866B2]'
                      : 'bg-[#002B5C] text-white'
                  }`}
                >
                  {msg.sender === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.sender === 'ai'
                      ? 'bg-[#F4F8FC] text-[#0F172A] rounded-tl-xs border border-slate-200/70'
                      : 'bg-[#0866B2] text-white rounded-tr-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#0866B2]/10 text-[#0866B2] flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-[#F4F8FC] border border-slate-200/70 rounded-2xl rounded-tl-xs px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0866B2] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#0866B2] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#0866B2] animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Selectable Options & Custom Input */}
          <div className="border-t border-slate-100 p-4 bg-white space-y-3">
            {!showRecommendations && !isTyping && (
              <div className="flex flex-wrap gap-2">
                {QUESTION_FLOW[stepIndex].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(opt)}
                    className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#F4F8FC] text-[#002B5C] border border-[#0866B2]/25 hover:bg-[#0866B2] hover:text-white transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleCustomQuestion} className="flex items-center gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Ask Quest AI about term plans, exclusions, or premiums..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#0866B2]"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-[#002B5C] text-white hover:bg-[#0866B2] transition-colors shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Profile Snapshot + Plain-Language Term Guide */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-[#002B5C] mb-3">Your Captured Profile</h3>
            <div className="space-y-2.5 text-xs">
              {[
                ['Monthly Income', answers.income],
                ['Dependants', answers.dependants],
                ['Age Band', answers.age],
                ['Occupation', answers.occupation],
                ['Existing Cover', answers.existing],
                ['Primary Goal', answers.goal],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                  <span className="text-slate-500">{label}</span>
                  <span className="font-semibold text-[#002B5C] text-right">
                    {val || 'Pending'}
                  </span>
                </div>
              ))}
            </div>
            {!showRecommendations && (
              <button
                onClick={() => {
                  setShowRecommendations(true);
                  showToast('Loaded Sample Recommendations', 'Showing illustrative options for quick preview.', 'info');
                }}
                className="w-full mt-4 py-2 rounded-xl text-xs font-semibold text-[#0866B2] bg-[#F4F8FC] hover:bg-[#0866B2]/10 transition-colors"
              >
                Quick-Skip to Sample Recommendations
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-[#0866B2]" />
              <h3 className="text-sm font-bold text-[#002B5C]">Plain-Language Term Guide</h3>
            </div>
            <div className="space-y-3">
              {SIMPLE_TERMS.map((item) => (
                <div key={item.term} className="p-3 rounded-xl bg-[#F4F8FC]">
                  <p className="text-xs font-bold text-[#002B5C]">{item.term}</p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Recommendation Cards */}
      {showRecommendations && (
        <div className="space-y-5 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#002B5C]">
                Illustrative Protection Categories for You
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select up to 2 cards to compare side-by-side.
              </p>
            </div>
            {compareIds.length === 2 && (
              <button
                onClick={() => setCompareModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-[#002B5C] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm hover:bg-[#0866B2] transition-colors self-start"
              >
                <Scale className="w-4 h-4" />
                Compare Selected (2)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recommendations.map((rec) => {
              const isSelected = compareIds.includes(rec.id);
              return (
                <div
                  key={rec.id}
                  className={`bg-white rounded-2xl p-6 border-2 transition-all flex flex-col justify-between ${
                    isSelected ? 'border-[#0866B2] shadow-md' : 'border-slate-200/80 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A]">
                        {rec.affordabilityTag}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {rec.premiumFrequency}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#0866B2] uppercase tracking-wider">
                      {rec.category}
                    </p>
                    <h3 className="text-lg font-bold text-[#002B5C] mt-1">{rec.name}</h3>

                    <div className="mt-4 p-3.5 rounded-xl bg-[#F4F8FC] grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-semibold">
                          Illustrative Cover
                        </p>
                        <p className="text-sm font-extrabold text-[#002B5C]">
                          {rec.illustrativeCoverage}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-semibold">
                          Sample Premium
                        </p>
                        <p className="text-sm font-extrabold text-[#0866B2]">{rec.samplePremium}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                      <strong className="text-[#002B5C]">Why it may suit you:</strong>{' '}
                      {rec.suitabilityReason}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {rec.keyBenefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5">
                    <button
                      onClick={() => toggleCompare(rec.id)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                        isSelected
                          ? 'bg-[#0866B2] text-white border-[#0866B2]'
                          : 'bg-white text-[#002B5C] border-slate-200 hover:border-[#0866B2]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Compare'}
                    </button>
                    <button
                      onClick={() => setLearnMoreItem(rec)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-[#F4F8FC] text-[#0866B2] hover:bg-[#0866B2]/10 transition-colors"
                    >
                      Learn More
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      const refId = `LQ-APP-${Math.floor(100000 + Math.random() * 900000)}`;
                      triggerCelebration({
                        title: 'Demo Application Submitted!',
                        subtitle: `${rec.name} queued for illustrative underwriting review.`,
                        xpEarned: 150,
                        updatedBalance: userPoints + 150,
                        referenceId: refId,
                        showConfetti: true,
                      });
                    }}
                    className="mt-2.5 w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#002B5C] to-[#0866B2] text-white hover:opacity-95 active:scale-[0.98] transition-all"
                  >
                    Apply (Demo Simulation)
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3 text-xs text-amber-900">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              <strong>Suitability Disclaimer:</strong> All figures above are illustrative sample
              categories for demonstration. Final suitability, eligibility, benefits, exclusions,
              and actual premiums depend on the insurer’s official underwriting assessment and
              policy terms.
            </span>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {compareModalOpen && comparedItems.length === 2 && (
        <div className="fixed inset-0 z-50 bg-[#002B5C]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setCompareModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#002B5C] mb-4">
              Illustrative Option Comparison
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {comparedItems.map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-[#F4F8FC] border border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold text-[#0866B2]">{item.category}</p>
                  <p className="text-base font-bold text-[#002B5C]">{item.name}</p>
                  <div className="text-xs space-y-1.5 pt-2 border-t border-slate-200/80">
                    <p><strong>Cover:</strong> {item.illustrativeCoverage}</p>
                    <p><strong>Sample Premium:</strong> {item.samplePremium}</p>
                    <p><strong>Frequency:</strong> {item.premiumFrequency}</p>
                    <p><strong>Exclusions:</strong> {item.exclusionsSummary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Learn More Modal */}
      {learnMoreItem && (
        <div className="fixed inset-0 z-50 bg-[#002B5C]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setLearnMoreItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-[#0866B2] uppercase">{learnMoreItem.category}</span>
            <h3 className="text-xl font-bold text-[#002B5C] mt-1">{learnMoreItem.name}</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <p><strong>Why it may suit you:</strong> {learnMoreItem.suitabilityReason}</p>
              <p><strong>Sample Premium & Frequency:</strong> {learnMoreItem.samplePremium} ({learnMoreItem.premiumFrequency})</p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <strong className="text-[#002B5C]">Key Exclusions & Terms Note:</strong>{' '}
                {learnMoreItem.exclusionsSummary}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
