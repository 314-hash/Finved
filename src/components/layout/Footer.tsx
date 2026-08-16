import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Share2, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Finved Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-0.5">
                <Image
                  src="/logo.png"
                  alt="Finved Logo"
                  width={32}
                  height={32}
                  className="object-contain w-full h-full rounded-lg"
                />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Fin<span className="text-emerald-400">ved</span>
              </span>
            </div>
            
            <p className="text-slate-300 text-xs font-bold italic">
              &quot;Find. Understand. Invest in what&apos;s growing.&quot;
            </p>

            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Integrated investment-research platform combining OpenBB multi-asset terminal data, xnews Bloomberg-style news telemetry, GrowthRadar AI scoring, and GrowthProof blockchain provenance.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                OpenBB Data Engine + GrowthProof Active
              </span>
            </div>
          </div>

          {/* Column 1: Intelligence */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Platform</h4>
            <ul className="space-y-2">
              <li><Link href="/terminal" className="hover:text-blue-400 transition-colors">OpenBB Terminal</Link></li>
              <li><Link href="/news" className="hover:text-blue-400 transition-colors">xnews Headline Feed</Link></li>
              <li><Link href="/radar" className="hover:text-blue-400 transition-colors">Growth Radar</Link></li>
              <li><Link href="/ai-agent" className="hover:text-blue-400 transition-colors">AI Copilot Workspace</Link></li>
              <li><Link href="/alerts" className="hover:text-blue-400 transition-colors">Opportunity Radar</Link></li>
            </ul>
          </div>

          {/* Column 2: Blockchain & Market */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Audit & Market</h4>
            <ul className="space-y-2">
              <li><Link href="/proof" className="hover:text-blue-400 transition-colors">GrowthProof Inspector</Link></li>
              <li><Link href="/reputation" className="hover:text-blue-400 transition-colors">Reputation Network</Link></li>
              <li><Link href="/reputation" className="hover:text-blue-400 transition-colors">Due Diligence Marketplace</Link></li>
              <li><Link href="/industry" className="hover:text-blue-400 transition-colors">Industry Sector Radar</Link></li>
            </ul>
          </div>

          {/* Column 3: Developers */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Developers & Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/developers" className="hover:text-blue-400 transition-colors">OpenBB & Finved REST API</Link></li>
              <li><Link href="/developers" className="hover:text-blue-400 transition-colors">RPC & SDK Downloads</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Security Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms & Compliance</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Finved Inc. All rights reserved. Research intelligence ≠ guaranteed investment advice.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/OpenBB-finance/OpenBB" target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">
              <Globe className="w-4 h-4" />
            </a>
            <a href="https://github.com/xbbg-org/xnews" target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">
              <Share2 className="w-4 h-4" />
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
