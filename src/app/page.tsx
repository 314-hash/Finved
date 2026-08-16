'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  ArrowRight, 
  Database, 
  Flame, 
  Newspaper,
  Terminal as TerminalIcon,
  ChevronRight
} from 'lucide-react';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { GlassCard } from '@/components/ui/GlassCard';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { NewsStream } from '@/components/news/NewsStream';

export default function HomePage() {
  const topGrowthCompanies = MOCK_COMPANIES.slice(0, 4);

  return (
    <div className="space-y-16 py-4">
      
      {/* Hero Section */}
      <section className="relative rounded-3xl p-8 sm:p-12 glass-panel border border-slate-800 overflow-hidden bg-grid-pattern glow-finved">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold">
            <Image src="/logo.png" alt="Finved Logo" width={22} height={22} className="rounded" />
            <span className="text-gradient-finved font-black text-sm">Finved Platform</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">OpenBB + xnews Integrated</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Discover the companies that are growing. <br />
            <span className="text-gradient-finved">Verify the evidence on-chain.</span>
          </h1>

          <p className="text-slate-200 text-base sm:text-xl font-bold italic tracking-wide">
            &quot;Find. Understand. Invest in what&apos;s growing.&quot;
          </p>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Finved combines **OpenBB multi-asset terminal data**, **xnews real-time Bloomberg headlines**, **AI Growth Scores (0–100)**, and **GrowthProof blockchain provenance** into one platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/dashboard"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-extrabold text-sm shadow-xl shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Launch Finved App</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/terminal"
              className="px-6 py-3.5 rounded-2xl glass-button text-slate-100 font-extrabold text-sm hover:scale-105 transition-all flex items-center gap-2"
            >
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>OpenBB Terminal</span>
            </Link>

            <Link
              href="/news"
              className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 border border-slate-800 font-extrabold text-sm transition-all flex items-center gap-2"
            >
              <Newspaper className="w-4 h-4 text-emerald-400" />
              <span>xnews Stream</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust & Live Statistics Counter Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Companies Tracked', value: '42,821', icon: Database, color: 'text-blue-400' },
          { label: 'OpenBB Macro Assets', value: '1,420 Active', icon: Cpu, color: 'text-emerald-400' },
          { label: 'xnews Live Wire Stream', value: 'Real-time NLP', icon: Newspaper, color: 'text-amber-400' },
          { label: 'Verified Proof Snapshots', value: '2,381 On-Chain', icon: ShieldCheck, color: 'text-purple-400' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={idx} hoverEffect={true} className="space-y-2 p-5 text-center sm:text-left">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs font-bold text-slate-400">{stat.label}</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
            </GlassCard>
          );
        })}
      </section>

      {/* xnews Live Wire Banner */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white">xnews Bloomberg-Style Live News Stream</h2>
          </div>
          <Link href="/news" className="text-xs font-bold text-blue-400 hover:underline">
            Open News Terminal →
          </Link>
        </div>

        <NewsStream limit={2} />
      </section>

      {/* Bento Grid: Featured Growth Accelerators */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Live Momentum</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">Top Accelerating Companies Right Now</h2>
          </div>
          <Link href="/radar" className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1">
            <span>View all 42k companies</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {topGrowthCompanies.map(comp => (
            <GlassCard key={comp.id} hoverEffect={true} className="space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl p-2.5 rounded-xl bg-slate-900 border border-slate-800">{comp.logo}</span>
                  <GrowthScoreBadge score={comp.growthScore} momentum={comp.momentum90d} size="sm" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-100 flex items-center gap-1.5">
                    <span>{comp.name}</span>
                  </h3>
                  <span className="text-[10px] text-slate-400 font-medium">{comp.sector}</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{comp.tagline}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">{comp.fundingTotal} ({comp.lastRound})</span>
                <Link
                  href={`/company/${comp.id}`}
                  className="text-blue-400 font-bold hover:underline flex items-center gap-0.5 text-[11px]"
                >
                  <span>Analyze</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Integrated Ecosystem Section */}
      <section className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white">The Integrated Finved Ecosystem</h2>
            <p className="text-xs text-slate-400">OpenBB Financial Data + xnews Telemetry + GrowthRadar Scoring + GrowthProof.</p>
          </div>
          <Link href="/developers" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200">
            View Developer APIs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link href="/terminal" className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3 group block">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-slate-100 group-hover:text-blue-400 transition-colors">1. OpenBB Terminal</h3>
            <p className="text-xs text-slate-400">Multi-asset equities, crypto, macro, SEC filings & valuation ratios.</p>
          </Link>

          <Link href="/news" className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3 group block">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Newspaper className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-slate-100 group-hover:text-amber-400 transition-colors">2. xnews Live Stream</h3>
            <p className="text-xs text-slate-400">Bloomberg-style breaking wire with AI bullish/bearish sentiment scoring.</p>
          </Link>

          <Link href="/radar" className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3 group block">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-slate-100 group-hover:text-cyan-400 transition-colors">3. Growth Radar</h3>
            <p className="text-xs text-slate-400">Dynamic 0–100 scores across 8 weighted growth dimensions.</p>
          </Link>

          <Link href="/proof" className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3 group block">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-slate-100 group-hover:text-emerald-400 transition-colors">4. GrowthProof</h3>
            <p className="text-xs text-slate-400">On-chain dataset SHA-256 snapshot hashing for audit.</p>
          </Link>
        </div>
      </section>

      {/* Developer CTA & Code Suite */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-extrabold text-white">Finved REST API & SDK Integration</h2>
          </div>
          <span className="text-xs font-mono text-slate-400">OpenBB • xnews • GrowthProof</span>
        </div>

        <CodeBlock />
      </section>

    </div>
  );
}
