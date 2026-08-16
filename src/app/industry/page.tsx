'use client';

import React from 'react';
import { MOCK_INDUSTRIES } from '@/data/mockIndustries';
import { SectorHeatmap } from '@/components/radar/SectorHeatmap';
import { Cpu, TrendingUp } from 'lucide-react';

export default function IndustryPage() {
  return (
    <div className="space-y-8 py-2">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 uppercase tracking-wider">
          <Cpu className="w-4 h-4" />
          <span>Sector Acceleration Engine</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">Industry Radar</h1>
        <p className="text-xs text-slate-400 mt-1">
          Monitor macro sector momentum before drilling down into individual startup opportunities.
        </p>
      </div>

      <SectorHeatmap sectors={MOCK_INDUSTRIES} />
    </div>
  );
}
