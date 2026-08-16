'use client';

import React, { useState } from 'react';
import { getTierColor, getTierFromScore } from '@/lib/utils';
import { GrowthScoreBreakdown } from '@/types';
import { ShieldCheck, Info } from 'lucide-react';

interface GrowthScoreBadgeProps {
  score: number;
  momentum?: number;
  size?: 'sm' | 'md' | 'lg';
  breakdown?: GrowthScoreBreakdown;
  showDetailsPopover?: boolean;
}

export const GrowthScoreBadge: React.FC<GrowthScoreBadgeProps> = ({
  score,
  momentum,
  size = 'md',
  breakdown,
  showDetailsPopover = true,
}) => {
  const [showPopover, setShowPopover] = useState(false);
  const tier = getTierFromScore(score);
  const colorStyle = getTierColor(tier);

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-bold',
    md: 'px-3 py-1 text-sm font-extrabold',
    lg: 'px-4 py-2 text-lg font-black',
  };

  return (
    <div className="relative inline-flex items-center">
      <div
        onMouseEnter={() => showDetailsPopover && setShowPopover(true)}
        onMouseLeave={() => showDetailsPopover && setShowPopover(false)}
        className={`inline-flex items-center gap-1.5 rounded-full border ${colorStyle.badgeBg} ${sizeClasses[size]} transition-all cursor-pointer hover:scale-105 shadow-sm`}
      >
        <span className="flex items-center gap-1">
          <span>{score}</span>
          <span className="text-[10px] opacity-75 font-normal">/100</span>
        </span>

        {momentum !== undefined && (
          <span className="ml-1 text-[11px] font-semibold text-emerald-400">
            {momentum >= 0 ? `+${momentum}%` : `${momentum}%`}
          </span>
        )}
      </div>

      {/* Popover Breakdown */}
      {showPopover && breakdown && (
        <div className="absolute top-full left-0 mt-2 z-50 w-72 p-4 rounded-xl glass-panel border border-slate-700/80 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5 font-semibold text-xs text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Growth Score Dimensions</span>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded ${colorStyle.badgeBg}`}>
              {tier}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <DimensionRow label="Revenue Momentum (20%)" score={breakdown.revenueMomentum} color="bg-blue-500" />
            <DimensionRow label="Funding Velocity (15%)" score={breakdown.fundingMomentum} color="bg-emerald-500" />
            <DimensionRow label="Hiring Surge (15%)" score={breakdown.hiringMomentum} color="bg-cyan-500" />
            <DimensionRow label="Product Releases (10%)" score={breakdown.productMomentum} color="bg-purple-500" />
            <DimensionRow label="Market Sector Share (15%)" score={breakdown.marketMomentum} color="bg-indigo-500" />
            <DimensionRow label="Investor Backing (10%)" score={breakdown.investorMomentum} color="bg-teal-500" />
            <DimensionRow label="Developer Activity (10%)" score={breakdown.developerActivity} color="bg-pink-500" />
            <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Info className="w-3 h-3 text-amber-400" />
                Risk Factor Adjustment:
              </span>
              <span className="text-amber-400 font-bold">-{breakdown.riskAdjustment} pts</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DimensionRow: React.FC<{ label: string; score: number; color: string }> = ({ label, score, color }) => (
  <div>
    <div className="flex justify-between text-[11px] text-slate-300 mb-0.5">
      <span>{label}</span>
      <span className="font-semibold text-slate-100">{score}/100</span>
    </div>
    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${score}%` }} />
    </div>
  </div>
);
