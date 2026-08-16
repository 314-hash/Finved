'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { RadarChart } from '@/components/radar/RadarChart';
import { MomentumTimeline } from '@/components/company/MomentumTimeline';
import { CompetitorCompare } from '@/components/company/CompetitorCompare';
import { NewsStream } from '@/components/news/NewsStream';
import { 
  ArrowLeft, 
  Globe, 
  Building, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  AlertTriangle,
  ExternalLink,
  Cpu,
  Newspaper
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function CompanyDetailPage() {
  const params = useParams();
  const companyId = params.id as string;
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'competitors' | 'provenance' | 'news'>('overview');

  const company = MOCK_COMPANIES.find(c => c.id === companyId) || MOCK_COMPANIES[0];
  const competitors = MOCK_COMPANIES.filter(c => c.id !== company.id && c.sector === company.sector);

  return (
    <div className="space-y-8 py-2">
      
      {/* Back Link */}
      <Link
        href="/radar"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-blue-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Finved Growth Radar</span>
      </Link>

      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-800 space-y-6 relative overflow-hidden bg-grid-pattern glow-finved">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="text-4xl p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">{company.logo}</span>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-white">{company.name}</h1>
                <GrowthScoreBadge score={company.growthScore} momentum={company.momentum90d} size="lg" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">{company.tagline}</p>
              
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-blue-400" />
                  {company.sector} ({company.subSector})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  {company.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  {company.employees} employees (+{company.hiringGrowth90d}% 90d)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2">
            <a
              href={company.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5"
            >
              <span>Visit Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="font-mono text-[10px] text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Proof Hash: {company.verifiedProofHash.slice(0, 8)}...</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-slate-400 text-[10px]">Total Funding</div>
            <div className="font-black text-slate-100 text-sm">{company.fundingTotal}</div>
            <div className="text-[10px] text-blue-400">{company.lastRound} ({company.lastRoundAmount})</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-slate-400 text-[10px]">Valuation</div>
            <div className="font-black text-slate-100 text-sm">{company.valuation}</div>
            <div className="text-[10px] text-emerald-400">Series B Benchmark</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-slate-400 text-[10px]">OpenBB Ticker / Velocity</div>
            <div className="font-black text-slate-100 text-sm font-mono">${company.openbbTicker || 'GR-AI'}</div>
            <div className="text-[10px] text-cyan-400">{company.githubCommitVelocity} commits/week</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-slate-400 text-[10px]">xnews Sentiment</div>
            <div className="font-black text-emerald-400 text-sm">+0.92 Bullish</div>
            <div className="text-[10px] text-slate-400">Low Operational Risk</div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-bold overflow-x-auto">
        {[
          { key: 'overview' as const, label: 'Intelligence Overview' },
          { key: 'news' as const, label: 'xnews Breaking Stories' },
          { key: 'timeline' as const, label: 'Milestone Timeline' },
          { key: 'competitors' as const, label: 'Competitor Matrix' },
          { key: 'provenance' as const, label: 'GrowthProof Audit' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* AI Explanation Box */}
          <div className="p-5 rounded-2xl glass-panel border border-blue-500/30 bg-blue-600/5 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-blue-300">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>AI Growth Signal Explanation</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{company.growthSignalSummary}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Radar Score Dimension Breakdown */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
              <h3 className="font-extrabold text-base text-white">Score Dimension Breakdown</h3>
              <RadarChart breakdown={company.growthBreakdown} companyName={company.name} />
            </div>

            {/* 6-Month Headcount & Growth Trajectory */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
              <h3 className="font-extrabold text-base text-white">6-Month Headcount Trajectory</h3>
              <div className="w-full h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={company.metricsHistory}>
                    <defs>
                      <linearGradient id="headcountGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00d084" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#00d084" stopOpacity={0} />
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
                    <Area type="monotone" dataKey="headcount" stroke="#00d084" strokeWidth={3} fillOpacity={1} fill="url(#headcountGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Key Investors & Risk Factors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-3">
              <h3 className="font-extrabold text-sm text-white">Top Syndicate Investors</h3>
              <div className="flex flex-wrap gap-2">
                {company.investors.map((inv, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200">
                    {inv}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>Identified Risk Factors</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {company.riskFactors.map((rf, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>{rf}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      )}

      {/* xnews Stories Tab */}
      {activeTab === 'news' && (
        <NewsStream filterCompany={company.name} />
      )}

      {/* Timeline Tab */}
      {activeTab === 'timeline' && (
        <div className="p-6 rounded-2xl glass-panel border border-slate-800">
          <MomentumTimeline timeline={company.timeline} />
        </div>
      )}

      {/* Competitors Tab */}
      {activeTab === 'competitors' && (
        <CompetitorCompare currentCompany={company} competitors={competitors} />
      )}

      {/* GrowthProof Tab */}
      {activeTab === 'provenance' && (
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-base">
            <ShieldCheck className="w-5 h-5" />
            <span>GrowthProof Blockchain Provenance Record</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3 font-mono text-xs text-slate-300">
            <div>
              <span className="text-slate-500">Company ID: </span>
              <span className="text-slate-200">{company.id}</span>
            </div>
            <div>
              <span className="text-slate-500">Cryptographic Dataset Hash (SHA-256): </span>
              <span className="text-emerald-400">{company.verifiedProofHash}</span>
            </div>
            <div>
              <span className="text-slate-500">Model Engine: </span>
              <span className="text-blue-400">Finved Intelligence v3.4</span>
            </div>
            <div>
              <span className="text-slate-500">Blockchain Network: </span>
              <span className="text-purple-400">GrowthProof L2 Consensus</span>
            </div>
            <div>
              <span className="text-slate-500">Status: </span>
              <span className="text-emerald-400 font-bold">VERIFIED ON-CHAIN ✓</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
