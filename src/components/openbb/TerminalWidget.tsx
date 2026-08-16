'use client';

import React, { useState } from 'react';
import { MOCK_OPENBB_ASSETS, MOCK_OPENBB_MACRO } from '@/data/mockOpenBB';
import { OpenBBAsset } from '@/types';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Cpu, DollarSign, Globe, Database, ArrowUpRight } from 'lucide-react';

export const TerminalWidget: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Equity' | 'Crypto' | 'FX' | 'FixedIncome' | 'Macro'>('Equity');

  const filteredAssets = MOCK_OPENBB_ASSETS.filter(a => a.category === activeCategory);

  return (
    <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-5 shadow-2xl">
      
      {/* Terminal Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-white flex items-center gap-2">
              <span>OpenBB Financial Terminal Data</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                SDK Connected
              </span>
            </h3>
            <p className="text-xs text-slate-400">Multi-asset market intelligence, macroeconomic indicators & fundamentals</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 overflow-x-auto text-xs font-semibold">
          {(['Equity', 'Crypto', 'FX', 'FixedIncome', 'Macro'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content View: Macro vs Asset Cards */}
      {activeCategory === 'Macro' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_OPENBB_MACRO.map(ind => (
            <div key={ind.code} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span className="font-mono">{ind.code}</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold">{ind.impact} Impact</span>
              </div>
              <div className="text-sm font-extrabold text-slate-100">{ind.name}</div>
              <div className="flex items-baseline justify-between pt-1">
                <span className="text-2xl font-black text-emerald-400">{ind.value}</span>
                <span className="text-xs font-mono text-slate-400">{ind.change}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAssets.map(asset => {
            const isPos = asset.changePct >= 0;
            const sparkData = asset.sparkline.map((v, i) => ({ i, v }));
            return (
              <div
                key={asset.symbol}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-xs font-black text-blue-400">{asset.symbol}</span>
                    <div className="text-xs font-bold text-slate-200">{asset.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-slate-100">${asset.price.toLocaleString()}</div>
                    <div className={`text-xs font-bold flex items-center justify-end gap-0.5 ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span>{isPos ? `+${asset.changePct}%` : `${asset.changePct}%`}</span>
                    </div>
                  </div>
                </div>

                {/* Sparkline Chart */}
                <div className="w-full h-[50px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData}>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={isPos ? '#10b981' : '#ef4444'}
                        fill={isPos ? '#10b98120' : '#ef444420'}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Valuation metrics if available */}
                {asset.peRatio && (
                  <div className="grid grid-cols-3 gap-1 text-[10px] pt-2 border-t border-slate-800 text-slate-400">
                    <div>P/E: <span className="text-slate-200 font-mono font-bold">{asset.peRatio}</span></div>
                    <div>P/S: <span className="text-slate-200 font-mono font-bold">{asset.psRatio}</span></div>
                    <div>FCF: <span className="text-emerald-400 font-mono font-bold">{asset.freeCashFlowYield}</span></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
