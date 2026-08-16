'use client';

import React from 'react';
import { IndustrySector } from '@/types';
import { TrendingUp, Cpu, Flame } from 'lucide-react';

interface SectorHeatmapProps {
  sectors: IndustrySector[];
}

export const SectorHeatmap: React.FC<SectorHeatmapProps> = ({ sectors }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-extrabold text-white">Industry Sector Momentum Heatmap</h3>
        </div>
        <span className="text-xs text-slate-400 font-semibold">Updated 5 mins ago</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sectors.map(sector => (
          <div
            key={sector.id}
            className="p-5 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-100">{sector.name}</h4>
                  <p className="text-[11px] text-slate-400">{sector.companyCount} active companies tracked</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-emerald-400">
                  {sector.momentumScore}/100
                </div>
                <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-0.5 justify-end">
                  <TrendingUp className="w-3 h-3" />
                  +{sector.growthYoY}% YoY
                </span>
              </div>
            </div>

            {/* Momentum Bar */}
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-400 rounded-full"
                style={{ width: `${sector.momentumScore}%` }}
              />
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {sector.trendingKeywords.map(kw => (
                <span key={kw} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono">
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
