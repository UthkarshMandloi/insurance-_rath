import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, Compass, MapPin } from 'lucide-react';
import { LIFEQUEST_WORLD_REGIONS } from '../../data/mockData';
import { WorldRegion } from '../../types';
import {
  ProtectionKingdomIsland,
  RewardsArenaIsland,
  SavingsValleyIsland,
  WealthHorizonIsland,
  WellnessIslandSVG,
} from './FloatingIslandsSVG';

interface PanoramicWorldHeroProps {
  onExploreJourney: () => void;
}

const ISLAND_POSITIONS: Record<
  WorldRegion['id'],
  { desktopClass: string; delay: number; floatOffset: number }
> = {
  protection: { desktopClass: 'lg:left-[4%] lg:top-[8%]', delay: 0, floatOffset: -8 },
  savings: { desktopClass: 'lg:left-[26%] lg:bottom-[10%]', delay: 0.4, floatOffset: 7 },
  wealth: { desktopClass: 'lg:left-[46%] lg:top-[4%]', delay: 0.8, floatOffset: -9 },
  wellness: { desktopClass: 'lg:right-[20%] lg:bottom-[12%]', delay: 1.2, floatOffset: 8 },
  rewards: { desktopClass: 'lg:right-[3%] lg:top-[10%]', delay: 1.5, floatOffset: -7 },
};

export const PanoramicWorldHero: React.FC<PanoramicWorldHeroProps> = ({
  onExploreJourney,
}) => {
  const [activeId, setActiveId] = useState<WorldRegion['id']>('protection');
  const [hoveredId, setHoveredId] = useState<WorldRegion['id'] | null>(null);
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();

  const activeRegion =
    LIFEQUEST_WORLD_REGIONS.find((r) => r.id === activeId) || LIFEQUEST_WORLD_REGIONS[0];

  const renderIslandSVG = (id: WorldRegion['id'], className?: string) => {
    switch (id) {
      case 'protection':
        return <ProtectionKingdomIsland className={className} />;
      case 'savings':
        return <SavingsValleyIsland className={className} />;
      case 'wealth':
        return <WealthHorizonIsland className={className} />;
      case 'wellness':
        return <WellnessIslandSVG className={className} />;
      case 'rewards':
        return <RewardsArenaIsland className={className} />;
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#087F79] via-[#174E3D] via-60% to-[#FFFDF9] pt-6 pb-12 sm:pt-10 sm:pb-16">
      {/* Magical Mystic Purple & Sky Lavender Ambient Glows */}
      <div className="absolute -top-12 left-1/4 w-[520px] h-[320px] bg-[#933FBA]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-1/5 w-[440px] h-[280px] bg-[#B9B5E8]/25 rounded-full blur-3xl pointer-events-none" />

      {/* Slowly Drifting Puffy Soft Cloud White Clouds */}
      {!prefersReduced && (
        <>
          <motion.div
            animate={{ x: [-20, 35, -20] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 left-[6%] w-40 h-14 bg-[#FFFDF9]/85 rounded-full blur-[1px] shadow-md pointer-events-none hidden sm:block"
          />
          <motion.div
            animate={{ x: [25, -30, 25] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-14 right-[8%] w-52 h-16 bg-[#FFFDF9]/85 rounded-full blur-[1px] shadow-md pointer-events-none hidden sm:block"
          />
          <motion.svg
            viewBox="0 0 60 24"
            className="absolute top-20 left-[32%] w-12 h-6 text-[#FFFDF9]/75 pointer-events-none hidden md:block"
            animate={{ x: [0, 80, 0], y: [0, -10, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M4 14C9 8 15 8 20 14C25 8 31 8 36 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </motion.svg>
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Clean Glass Hero Overlay */}
        <div className="max-w-3xl mx-auto text-center bg-[#FFFDF9]/92 backdrop-blur-md border border-[#FFFDF9] rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#087F79]/12 border border-[#087F79]/25 text-[#174E3D] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F28B55]" />
            Insurance रथ • Proposed for SBI Life IdeationX
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#174E3D] tracking-tight leading-[1.1]">
            YOUR LIFE. YOUR QUEST. YOUR WORLD.
          </h1>

          <p className="text-sm sm:text-base text-slate-700 mt-3 max-w-2xl mx-auto leading-relaxed font-medium">
            Discover a smarter way to protect your family, build financial security and earn
            rewards.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm text-[#FFFDF9] bg-gradient-to-r from-[#087F79] via-[#27A65A] to-[#087F79] hover:opacity-95 active:scale-[0.98] shadow-md transition-all inline-flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-[#F3C75B]" />
              ENTER THE LIFEQUEST WORLD
            </button>
            <button
              onClick={onExploreJourney}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-bold text-sm text-[#174E3D] bg-[#FFFDF9] border border-[#087F79]/30 hover:border-[#087F79] shadow-xs transition-all inline-flex items-center justify-center gap-2"
            >
              EXPLORE THE JOURNEY
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DESKTOP PANORAMIC 3D WORLD */}
        <div className="hidden lg:block relative h-[470px] rounded-[2.25rem] bg-gradient-to-b from-[#087F79]/85 via-[#087F79]/65 to-[#933FBA]/55 border-2 border-[#FFFDF9]/50 shadow-2xl overflow-hidden">
          {/* Central Turquoise Water & Mystic Shadow */}
          <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-b from-[#2DD4BF]/25 via-[#087F79]/45 to-[#933FBA]/45 pointer-events-none" />

          {/* Glowing Warm Gold Pathways Connecting Islands */}
          <svg
            viewBox="0 0 1200 470"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <path
              d="M180 175 Q 310 340, 420 315 T 670 155 T 920 310 T 1060 170"
              fill="none"
              stroke="#F3C75B"
              strokeWidth="5"
              strokeDasharray="12 10"
              strokeOpacity="0.85"
            />
          </svg>

          {/* 5 Interactive Floating Islands */}
          {LIFEQUEST_WORLD_REGIONS.map((region) => {
            const pos = ISLAND_POSITIONS[region.id];
            const isSelected = activeId === region.id;
            const isHovered = hoveredId === region.id;

            return (
              <motion.button
                key={region.id}
                onClick={() => setActiveId(region.id)}
                onMouseEnter={() => setHoveredId(region.id)}
                onMouseLeave={() => setHoveredId(null)}
                animate={
                  prefersReduced
                    ? undefined
                    : { y: isHovered || isSelected ? -10 : [0, pos.floatOffset, 0] }
                }
                transition={
                  isHovered || isSelected
                    ? { duration: 0.25 }
                    : { duration: 4.5, delay: pos.delay, repeat: Infinity, ease: 'easeInOut' }
                }
                className={`absolute ${pos.desktopClass} group focus:outline-none z-10`}
                aria-label={`Explore ${region.name}`}
              >
                <div
                  className={`relative transition-all duration-300 ${
                    isSelected
                      ? 'scale-110 drop-shadow-[0_22px_32px_rgba(147,63,186,0.45)]'
                      : 'hover:scale-105 drop-shadow-[0_14px_20px_rgba(23,78,61,0.45)]'
                  }`}
                >
                  {renderIslandSVG(region.id, 'w-52 h-44')}

                  <span
                    className={`absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap shadow-md border transition-all inline-flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#174E3D] text-[#F3C75B] border-[#F3C75B]'
                        : 'bg-[#FFFDF9]/95 text-[#174E3D] border-white'
                    }`}
                  >
                    <MapPin className="w-3 h-3 text-[#F28B55]" />
                    {region.name}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* MOBILE / TABLET SWIPEABLE ISLAND EXPLORER */}
        <div className="lg:hidden space-y-4">
          <div className="flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory custom-scrollbar">
            {LIFEQUEST_WORLD_REGIONS.map((region) => {
              const isSelected = activeId === region.id;
              return (
                <button
                  key={region.id}
                  onClick={() => setActiveId(region.id)}
                  className={`min-w-[210px] snap-center rounded-3xl p-4 border-2 transition-all flex flex-col items-center text-center ${
                    isSelected
                      ? 'bg-[#FFFDF9] border-[#F3C75B] shadow-lg'
                      : 'bg-[#FFFDF9]/90 border-white/70 shadow-xs'
                  }`}
                >
                  {renderIslandSVG(region.id, 'w-40 h-32')}
                  <span className="mt-1 text-xs font-extrabold text-[#174E3D]">{region.name}</span>
                  <span className="text-[11px] text-slate-600">{region.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Island Focus Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={`rounded-3xl bg-gradient-to-r ${activeRegion.gradient} p-5 sm:p-6 text-[#FFFDF9] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/25`}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-extrabold uppercase tracking-wider">
                  Selected Island • {activeRegion.name}
                </span>
                <span className="text-xs font-bold text-[#F3C75B]">
                  {activeRegion.rewardHighlight}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">{activeRegion.subtitle}</h2>
              <p className="text-xs sm:text-sm text-white/90 max-w-2xl">
                {activeRegion.description}
              </p>
            </div>

            <button
              onClick={() => navigate(activeRegion.route)}
              className="px-5 py-3 rounded-2xl bg-[#FFFDF9] text-[#174E3D] text-sm font-extrabold hover:bg-[#F3C75B]/20 hover:text-white border border-white/40 transition-colors inline-flex items-center justify-center gap-2 shrink-0 shadow-sm"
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
