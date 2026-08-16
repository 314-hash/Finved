'use client';

import React from 'react';
import { MOCK_OPENBB_ASSETS } from '@/data/mockOpenBB';
import { Database, ShieldCheck } from 'lucide-react';

export const FundamentalRatios: React.FC = () => {
  const stocks = MOCK_OPENBB_ASSETS.filter(a => a.peRatio !== undefined);

  return (
    <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-400" />
          <h3 className="font-extrabold text-base text-white">OpenBB Fundamental Valuation Ratios</h3>
        </div>
        <span className="text-xs text-slate-400 font-mono">Source: OpenBB Data Engine</span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-900/90 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3 px-4">Asset</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">P/E Ratio</th>
              <th className="py-3 px-4">P/S Ratio</th>
              <th className="py-3 px-4">EV/EBITDA</th>
              <th className="py-3 px-4">FCF Yield</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300 font-mono">
            {stocks.map(stk => (
              <tr key={stk.symbol} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-100 font-sans">{stk.name} ({stk.symbol})</td>
                <td className="py-3 px-4 text-emerald-400">${stk.price}</td>
                <td className="py-3 px-4 text-blue-400">{stk.peRatio}x</td>
                <td className="py-3 px-4">{stk.psRatio}x</td>
                <td className="py-3 px-4">{stk.evToEbitda}x</td>
                <td className="py-3 px-4 text-emerald-400 font-bold">{stk.freeCashFlowYield}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
