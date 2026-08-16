'use client';

import React from 'react';
import Link from 'next/link';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { MOCK_INDUSTRIES } from '@/data/mockIndustries';
import { MOCK_OPENBB_ASSETS } from '@/data/mockOpenBB';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { GlassCard } from '@/components/ui/GlassCard';
import { NewsStream } from '@/components/news/NewsStream';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShieldCheck, 
  Flame, 
  Bell, 
  Plus, 
  Sparkles, 
  ArrowUpRight,
  Cpu,
  Newspaper
} from 'lucide-react';

export default function DashboardPage() {
  const portfolioHistory = [
    { month: 'Jan', value: 1200000, signals: 420 },
    { month: 'Feb', value: 1450000, signals: 580 },
    { month: 'Mar', value: 1820000, signals: 720 },
    { month: 'Apr', value: 2100000, signals: 890 },
    { month: 'May', value: 2650000, signals: 1100 },
    { month: 'Jun', value: 3100000, signals: 1420 },
    { month: 'Jul', value: 3850000, signals: 1850 },
    { month: 'Aug', value: 4250000, signals: 2380 },
  ];

  const sectorDistribution = MOCK_INDUSTRIES.map(ind => ({
    name: ind.name.split(' ')[0],
    score: ind.momentumScore,
    companies: ind.companyCount,
  }));

  return (
    <div className="space-y-8 py-2">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" />
            <span>Finved Enterprise Dashboard</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Investment Intelligence Analytics</h1>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <Link
            href="/terminal"
            className="px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <Cpu className="w-4 h-4 text-blue-400" />
            <span>OpenBB Terminal</span>
          </Link>

          <Link
            href="/news"
            className="px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <Newspaper className="w-4 h-4 text-emerald-400" />
            <span>xnews Wire</span>
          </Link>

          <Link
            href="/radar"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Growth Radar</span>
          </Link>
        </div>
      </div>

      {/* OpenBB Macro Ticker Bar */}
      <div className="p-3 rounded-2xl glass-panel border border-slate-800 flex items-center gap-4 overflow-x-auto text-xs">
        <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
          <Cpu className="w-3.5 h-3.5" />
          OpenBB Tickers:
        </span>
        {MOCK_OPENBB_ASSETS.map(asset => (
          <div key={asset.symbol} className="flex items-center gap-2 bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-800 whitespace-nowrap">
            <span className="font-mono font-bold text-slate-200">${asset.symbol}</span>
            <span className="font-mono text-slate-100">${asset.price}</span>
            <span className={`font-mono text-[10px] font-bold ${asset.changePct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {asset.changePct >= 0 ? `+${asset.changePct}%` : `${asset.changePct}%`}
            </span>
          </div>
        ))}
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard hoverEffect={true} className="space-y-2 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Watchlist Capital Value</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">$4.25M</div>
          <div className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
            <span>+18.4% 90d portfolio yield</span>
          </div>
        </GlassCard>

        <GlassCard hoverEffect={true} className="space-y-2 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Average Growth Score</span>
            <TrendingUp className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-blue-400">88.4 / 100</div>
          <div className="text-[11px] text-blue-400 font-bold">Top 5% market tier</div>
        </GlassCard>

        <GlassCard hoverEffect={true} className="space-y-2 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Hiring Acceleration</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-cyan-300">+28.2%</div>
          <div className="text-[11px] text-slate-400">Across 12 watched companies</div>
        </GlassCard>

        <GlassCard hoverEffect={true} className="space-y-2 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>GrowthProof Audited</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400">100%</div>
          <div className="text-[11px] text-emerald-400/90 font-mono">143 dataset proofs</div>
        </GlassCard>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Growth & Portfolio Trajectory Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-white">Capital Trajectory & OpenBB Macro Telemetry</h3>
              <p className="text-xs text-slate-400">Historical valuation growth vs. real-time AI signal density</p>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
              +285% YoY
            </span>
          </div>

          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioHistory}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0066ff" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0066ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="value" stroke="#0066ff" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Momentum Bar Chart */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div>
            <h3 className="font-extrabold text-base text-white">Sector Momentum Scores</h3>
            <p className="text-xs text-slate-400">Comparing relative sector acceleration</p>
          </div>

          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorDistribution.slice(0, 5)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" tick={{ fontSize: 11 }} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" fill="#00d084" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* xnews Stream & Watchlist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-white">xnews Breaking Wire Stream</h3>
            <Link href="/news" className="text-xs font-bold text-blue-400 hover:underline">
              View All Wire →
            </Link>
          </div>
          <NewsStream limit={3} />
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-white">Watchlist Accelerators</h3>
            <Link href="/radar" className="text-xs font-bold text-blue-400 hover:underline">
              Radar →
            </Link>
          </div>

          <div className="divide-y divide-slate-800">
            {MOCK_COMPANIES.slice(0, 4).map(comp => (
              <div key={comp.id} className="py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl p-1.5 rounded-xl bg-slate-900 border border-slate-800">{comp.logo}</span>
                  <div>
                    <Link href={`/company/${comp.id}`} className="font-bold text-xs text-slate-100 hover:text-blue-400 transition-colors">
                      {comp.name}
                    </Link>
                    <div className="text-[10px] text-slate-400">{comp.sector}</div>
                  </div>
                </div>
                <GrowthScoreBadge score={comp.growthScore} momentum={comp.momentum90d} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
