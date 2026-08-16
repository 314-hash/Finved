'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, TrendingUp, ShieldCheck, Cpu, Bell, Newspaper, Sparkles } from 'lucide-react';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { MOCK_OPENBB_ASSETS } from '@/data/mockOpenBB';
import { MOCK_XNEWS_STORIES } from '@/data/mockXNews';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredCompanies = MOCK_COMPANIES.filter(
    c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.sector.toLowerCase().includes(query.toLowerCase()) ||
      c.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const filteredOpenBB = MOCK_OPENBB_ASSETS.filter(
    a =>
      a.symbol.toLowerCase().includes(query.toLowerCase()) ||
      a.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredNews = MOCK_XNEWS_STORIES.filter(
    n =>
      n.headline.toLowerCase().includes(query.toLowerCase()) ||
      n.summary.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (url: string) => {
    router.push(url);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-2xl rounded-2xl glass-panel border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-900/90">
          <Search className="w-5 h-5 text-blue-400 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search Finved assets, OpenBB macro, xnews headlines, AI research..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Commands & Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4 text-xs">
          {query === '' && (
            <div>
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Finved Quick Navigation
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                <button
                  onClick={() => handleSelect('/terminal')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/40 hover:bg-blue-600/20 text-slate-200 border border-slate-800 hover:border-blue-500/40 transition-all text-left"
                >
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="font-semibold">OpenBB Terminal</div>
                    <div className="text-[10px] text-slate-400">Multi-asset market data & SEC filings</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelect('/news')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/40 hover:bg-emerald-600/20 text-slate-200 border border-slate-800 hover:border-emerald-500/40 transition-all text-left"
                >
                  <Newspaper className="w-4 h-4 text-emerald-400" />
                  <div>
                    <div className="font-semibold">xnews Live Stream</div>
                    <div className="text-[10px] text-slate-400">Bloomberg-style real-time news</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelect('/radar')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/40 hover:bg-cyan-600/20 text-slate-200 border border-slate-800 hover:border-cyan-500/40 transition-all text-left"
                >
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="font-semibold">Growth Radar</div>
                    <div className="text-[10px] text-slate-400">Discover fast-growing startups</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelect('/ai-agent')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/40 hover:bg-purple-600/20 text-slate-200 border border-slate-800 hover:border-purple-500/40 transition-all text-left"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <div>
                    <div className="font-semibold">AI Copilot</div>
                    <div className="text-[10px] text-slate-400">Natural language research</div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* OpenBB Assets */}
          {filteredOpenBB.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                OpenBB Market Assets ({filteredOpenBB.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredOpenBB.map(asset => (
                  <button
                    key={asset.symbol}
                    onClick={() => handleSelect('/terminal')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-all"
                  >
                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-bold text-blue-400">${asset.symbol}</span>
                      <span className="text-slate-300 font-sans">{asset.name}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 font-mono">${asset.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* xnews Stories */}
          {filteredNews.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                xnews Headlines ({filteredNews.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredNews.slice(0, 3).map(story => (
                  <button
                    key={story.id}
                    onClick={() => handleSelect('/news')}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <Newspaper className="w-3.5 h-3.5 text-amber-400" />
                      <div className="font-semibold text-slate-200 line-clamp-1">{story.headline}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      {story.sentimentLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Companies Results */}
          {filteredCompanies.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Finved Tracked Companies ({filteredCompanies.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredCompanies.slice(0, 4).map(company => (
                  <button
                    key={company.id}
                    onClick={() => handleSelect(`/company/${company.id}`)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-800/70 text-left transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{company.logo}</span>
                      <div>
                        <div className="font-bold text-slate-100">{company.name}</div>
                        <div className="text-[10px] text-slate-400">{company.sector}</div>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                      Score {company.growthScore}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex justify-between text-[11px] text-slate-500">
          <span>Press ESC to close</span>
          <span>Powered by OpenBB & xnews Integrations</span>
        </div>
      </div>
    </div>
  );
};
