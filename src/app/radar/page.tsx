'use client';

import React, { useState } from 'react';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { MOCK_INDUSTRIES } from '@/data/mockIndustries';
import { CompanyTable } from '@/components/radar/CompanyTable';
import { SectorHeatmap } from '@/components/radar/SectorHeatmap';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { TrendingUp, ShieldCheck, Flame, SlidersHorizontal, Info, Sparkles } from 'lucide-react';

export default function RadarPage() {
  const [activeTab, setActiveTab] = useState<'table' | 'heatmap'>('table');
  const [showFormulaModal, setShowFormulaModal] = useState(false);

  return (
    <div className="space-y-8 py-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" />
            <span>Discovery Engine</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Growth Radar</h1>
          <p className="text-xs text-slate-400 mt-1">
            Discover accelerating companies evaluated continuously across 8 weighted growth dimensions.
          </p>
        </div>

        {/* View Switcher & Formula Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFormulaModal(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1.5"
          >
            <Info className="w-4 h-4 text-amber-400" />
            <span>Score Formula Breakdown</span>
          </button>

          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('table')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'table'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Company Table
            </button>
            <button
              onClick={() => setActiveTab('heatmap')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'heatmap'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sector Heatmap
            </button>
          </div>
        </div>
      </div>

      {/* Score Tier Legend */}
      <div className="p-4 rounded-2xl glass-panel border border-slate-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
        {[
          { range: '90 – 100', label: 'Exceptional Growth', color: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10' },
          { range: '75 – 89', label: 'Strong Growth', color: 'border-blue-500/40 text-blue-300 bg-blue-500/10' },
          { range: '60 – 74', label: 'Growing', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10' },
          { range: '40 – 59', label: 'Stable / Watch', color: 'border-amber-500/40 text-amber-300 bg-amber-500/10' },
          { range: '20 – 39', label: 'Weak Momentum', color: 'border-orange-500/40 text-orange-300 bg-orange-500/10' },
          { range: '0 – 19', label: 'Declining / Risk', color: 'border-red-500/40 text-red-300 bg-red-500/10' },
        ].map((tier, idx) => (
          <div key={idx} className={`p-2.5 rounded-xl border ${tier.color} text-center space-y-0.5`}>
            <div className="font-mono font-bold text-xs">{tier.range}</div>
            <div className="text-[10px] font-semibold opacity-90">{tier.label}</div>
          </div>
        ))}
      </div>

      {/* Main View Tab Content */}
      {activeTab === 'table' ? (
        <CompanyTable companies={MOCK_COMPANIES} />
      ) : (
        <SectorHeatmap sectors={MOCK_INDUSTRIES} />
      )}

      {/* Score Formula Explanation Modal */}
      {showFormulaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-2xl glass-panel border border-slate-700/80 p-6 space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 font-bold text-slate-100 text-sm">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Growth Score (0–100) Algorithm Weights</span>
              </div>
              <button
                onClick={() => setShowFormulaModal(false)}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              GrowthRadar AI calculates dynamic Growth Scores strictly based on observable performance signals:
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Revenue Momentum</span>
                <span className="font-mono text-blue-400 font-bold">20% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Funding Velocity & Round Recency</span>
                <span className="font-mono text-emerald-400 font-bold">15% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Hiring Surge & Engineering Growth</span>
                <span className="font-mono text-cyan-400 font-bold">15% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Product Releases & Patent Filings</span>
                <span className="font-mono text-purple-400 font-bold">10% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Industry Market Share Momentum</span>
                <span className="font-mono text-indigo-400 font-bold">15% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Tier-1 Investor Track Record</span>
                <span className="font-mono text-teal-400 font-bold">10% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Developer Commit Velocity (GitHub)</span>
                <span className="font-mono text-pink-400 font-bold">10% Weight</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="font-semibold text-slate-200">Risk Factor Adjustment (Executive Churn / Burn)</span>
                <span className="font-mono text-amber-400 font-bold">5% Deductive</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 italic">
              Note: Growth scores represent signal strength, not guaranteed financial investment advice.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
