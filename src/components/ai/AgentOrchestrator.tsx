'use client';

import React from 'react';
import { Search, DollarSign, TrendingUp, ShieldAlert, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

export const AgentOrchestrator: React.FC = () => {
  const agents = [
    {
      name: 'Discovery Agent',
      icon: Search,
      color: 'border-blue-500/40 text-blue-400 bg-blue-500/10',
      description: 'Scrapes SEC filings, GitHub activity, job boards, social & Web3 TVL.',
    },
    {
      name: 'Financial Agent',
      icon: DollarSign,
      color: 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10',
      description: 'Analyzes funding velocity, revenue run-rate, valuation multiple & investors.',
    },
    {
      name: 'Growth Engine',
      icon: TrendingUp,
      color: 'border-cyan-500/40 text-cyan-400 bg-cyan-500/10',
      description: 'Calculates dynamic 0–100 score across 8 weighted growth dimensions.',
    },
    {
      name: 'Risk Engine',
      icon: ShieldAlert,
      color: 'border-amber-500/40 text-amber-400 bg-amber-500/10',
      description: 'Identifies warning signals, executive churn, high burn rate & legal risks.',
    },
    {
      name: 'Verification Agent',
      icon: ShieldCheck,
      color: 'border-purple-500/40 text-purple-400 bg-purple-500/10',
      description: 'Generates SHA-256 hashes & registers dataset proofs to GrowthProof chain.',
    },
  ];

  return (
    <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-purple-400" />
          <div>
            <h3 className="font-extrabold text-base text-white">Autonomous Multi-Agent Architecture</h3>
            <p className="text-xs text-slate-400">Specialized micro-agents orchestrating real-time company intelligence</p>
          </div>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
          5/5 Agents Online
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {agents.map((ag, idx) => {
          const Icon = ag.icon;
          return (
            <div key={idx} className="relative group">
              <div className={`p-4 rounded-xl border ${ag.color} space-y-2 h-full flex flex-col justify-between transition-all group-hover:scale-105`}>
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-mono text-slate-400">Step {idx + 1}</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-xs text-slate-100">{ag.name}</h4>
                  <p className="text-[10px] text-slate-400 leading-tight mt-1">{ag.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
