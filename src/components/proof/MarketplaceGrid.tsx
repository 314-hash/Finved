'use client';

import React, { useState } from 'react';
import { MOCK_MARKETPLACE_REPORTS, MOCK_RESEARCHERS } from '@/data/mockMarketplace';
import { Award, Star, ShieldCheck, Download, ExternalLink, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MarketplaceGrid: React.FC = () => {
  const [unlockedReports, setUnlockedReports] = useState<string[]>([]);

  const handlePurchase = (id: string) => {
    if (unlockedReports.includes(id)) return;
    setUnlockedReports(prev => [...prev, id]);
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
      // fallback
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Researchers Reputation Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <h3 className="font-extrabold text-base text-white">Verified Research Reputation Leaderboard</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_RESEARCHERS.map(analyst => (
            <div
              key={analyst.id}
              className="p-5 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">{analyst.avatar}</span>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-100 flex items-center gap-1">
                      <span>{analyst.name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">@{analyst.handle}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-amber-400">{analyst.reputationPoints.toLocaleString()} pts</div>
                  <span className="text-[10px] font-semibold text-emerald-400">{analyst.accuracyRate}% Accuracy</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{analyst.bio}</p>

              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-800 text-slate-400">
                <span>{analyst.verifiedCount} Verified Reports</span>
                <span>{analyst.trackedCompanies} Tracked Companies</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research Marketplace Reports Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base text-white">Verified Due Diligence Marketplace</h3>
          <span className="text-xs text-slate-400">{MOCK_MARKETPLACE_REPORTS.length} Verified Reports Available</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_MARKETPLACE_REPORTS.map(report => {
            const isUnlocked = unlockedReports.includes(report.id);
            return (
              <div
                key={report.id}
                className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 font-semibold text-[10px]">
                      {report.sector}
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-[11px]">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{report.rating}</span>
                      <span className="text-slate-500 font-normal">({report.downloadsCount} downloads)</span>
                    </div>
                  </div>

                  <h4 className="font-extrabold text-sm text-slate-100 leading-snug">{report.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{report.summary}</p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{report.author.avatar}</span>
                    <div className="text-[11px]">
                      <div className="font-semibold text-slate-200">{report.author.name}</div>
                      <div className="text-[9px] font-mono text-emerald-400">Hash: {report.proofHash.slice(0, 8)}...</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePurchase(report.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isUnlocked
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Unlocked PDF</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Unlock for ${report.priceUsd}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
