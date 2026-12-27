import React from 'react';
import { Trophy } from 'lucide-react';
import { CustomerLeaderboardEntry } from '../../types';
import { TierBadge3D } from '../illustrations/VisualAssets';

interface LeaderboardProps {
  entries: CustomerLeaderboardEntry[];
  currentUserXP: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries, currentUserXP }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#002B5C]">
              Wellness Leaderboard
            </h2>
            <p className="text-xs text-slate-500">Top community members (Demo)</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {entries.map((entry) => {
          const displayXP = entry.isCurrentUser ? currentUserXP : entry.xp;
          return (
            <div
              key={entry.rank}
              className={`p-3 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                entry.isCurrentUser
                  ? 'bg-[#F4F8FC] border-[#0866B2] shadow-xs'
                  : 'bg-white border-slate-200/75'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-6 text-center text-xs font-extrabold shrink-0 ${
                    entry.rank === 1
                      ? 'text-amber-500'
                      : entry.rank === 2
                      ? 'text-slate-500'
                      : entry.rank === 3
                      ? 'text-amber-700'
                      : 'text-slate-400'
                  }`}
                >
                  #{entry.rank}
                </span>
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${entry.avatarColor} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                >
                  {entry.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#002B5C] truncate">{entry.name}</p>
                  <div className="flex items-center gap-1.5">
                    <TierBadge3D tier={entry.tier} className="w-4 h-4" />
                    <span className="text-[11px] text-slate-500 capitalize">{entry.tier}</span>
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-sm font-extrabold text-[#0866B2]">
                  {displayXP.toLocaleString()}
                </p>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">XP</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
