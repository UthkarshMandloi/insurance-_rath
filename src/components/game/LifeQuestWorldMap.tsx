import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { LIFEQUEST_WORLD_REGIONS } from '../../data/mockData';
import { WorldRegion } from '../../types';
import {
  ClaimCareIllustration,
  QuestAIIllustration,
  SecureVaultIllustration,
  ShieldAuraIllustration,
  TogetherShieldIllustration,
  TrophyGiftIllustration,
} from '../illustrations/VisualAssets';

export const LifeQuestWorldMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<WorldRegion['id']>('protection');
  const navigate = useNavigate();

  const activeRegion =
    LIFEQUEST_WORLD_REGIONS.find((r) => r.id === selectedId) || LIFEQUEST_WORLD_REGIONS[0];

  const getRegionArt = (id: WorldRegion['id'], className = 'w-12 h-12') => {
    switch (id) {
      case 'protection':
        return <ShieldAuraIllustration className={className} />;
      case 'savings':
        return <TogetherShieldIllustration className={className} />;
      case 'wealth':
        return <SecureVaultIllustration className={className} />;
      case 'wellness':
        return <ClaimCareIllustration className={className} />;
      case 'rewards':
        return <TrophyGiftIllustration className={className} />;
      default:
        return <QuestAIIllustration className={className} />;
    }
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
      {/* World Header */}
      <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#174E3D] via-[#087F79] to-[#933FBA] text-[#FFFDF9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-[#FACC15]" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-sky-200">
              Interactive Financial Adventure Map
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
              THE LIFEQUEST WORLD
            </h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold self-start sm:self-auto">
          <MapPin className="w-3.5 h-3.5 text-[#FACC15]" />
          5 / 5 Regions Unlocked
        </span>
      </div>

      {/* Interactive Adventure Map Canvas */}
      <div className="p-5 sm:p-7 bg-gradient-to-b from-[#F4F8FC] to-white space-y-6">
        {/* Desktop & Tablet Overworld Path */}
        <div className="relative">
          {/* Connecting Adventure Path Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-1.5 bg-slate-200 rounded-full overflow-hidden pointer-events-none">
            <div className="h-full w-4/5 bg-gradient-to-r from-[#0866B2] via-[#00A9E8] to-[#16A36A] rounded-full" />
          </div>

          {/* 5 Region Nodes (Horizontal scroll on mobile, 5-col grid on desktop) */}
          <div className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto pb-2 lg:pb-0 snap-x snap-mandatory custom-scrollbar relative z-10">
            {LIFEQUEST_WORLD_REGIONS.map((region, idx) => {
              const selected = region.id === activeRegion.id;
              return (
                <motion.button
                  key={region.id}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedId(region.id)}
                  className={`min-w-[185px] lg:min-w-0 snap-start rounded-2xl p-4 border-2 text-left transition-all flex flex-col items-center text-center relative ${
                    selected
                      ? 'bg-white border-[#0866B2] shadow-lg ring-4 ring-[#00A9E8]/15'
                      : 'bg-white/90 border-slate-200/80 hover:border-[#0866B2]/45 shadow-xs'
                  }`}
                >
                  <span className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full bg-[#002B5C] text-white text-[10px] font-extrabold flex items-center justify-center">
                    0{idx + 1}
                  </span>
                  <div className="mt-2 mb-2 relative">
                    {selected && (
                      <span className="absolute inset-0 rounded-full bg-[#00A9E8]/20 animate-ping" />
                    )}
                    {getRegionArt(region.id, 'w-14 h-14 relative')}
                  </div>
                  <p className="text-[11px] font-extrabold tracking-wider text-[#002B5C]">
                    {region.name}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    {region.subtitle}
                  </p>
                  <div className="w-full mt-3 space-y-1">
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${region.gradient}`}
                        style={{ width: `${region.progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] font-bold text-[#0866B2]">{region.progress}% Explored</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Region Detail Panel (Camera-like focus transition) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className={`rounded-3xl bg-gradient-to-br ${activeRegion.gradient} p-5 sm:p-7 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6`}
          >
            <div className="flex items-start gap-4">
              <div className="bg-white/15 backdrop-blur-xs p-3 rounded-2xl border border-white/25 shrink-0 hidden sm:block">
                {getRegionArt(activeRegion.id, 'w-16 h-16')}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-wider">
                    {activeRegion.name}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FACC15]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {activeRegion.rewardHighlight}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold">{activeRegion.subtitle}</h3>
                <p className="text-xs sm:text-sm text-sky-100/95 max-w-2xl leading-relaxed">
                  {activeRegion.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(activeRegion.route)}
              className="px-5 py-3 rounded-2xl bg-white text-[#002B5C] font-extrabold text-sm hover:bg-sky-50 active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 shrink-0 shadow-md"
            >
              {activeRegion.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
