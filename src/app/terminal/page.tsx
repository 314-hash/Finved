'use client';

import React from 'react';
import { TerminalWidget } from '@/components/openbb/TerminalWidget';
import { FundamentalRatios } from '@/components/openbb/FundamentalRatios';
import { Cpu, Globe, Database, ExternalLink } from 'lucide-react';

export default function TerminalPage() {
  return (
    <div className="space-y-8 py-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>OpenBB Integration Module</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">OpenBB Financial Data Terminal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Access multi-asset equities, crypto, FX, fixed income, macroeconomic indicators, and SEC filings.
          </p>
        </div>

        <a
          href="https://github.com/OpenBB-finance/OpenBB"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
        >
          <Globe className="w-4 h-4 text-blue-400" />
          <span>OpenBB GitHub Repository</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </a>
      </div>

      <TerminalWidget />
      <FundamentalRatios />
    </div>
  );
}
