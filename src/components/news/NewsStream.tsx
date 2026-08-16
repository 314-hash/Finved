'use client';

import React, { useState } from 'react';
import { MOCK_XNEWS_STORIES } from '@/data/mockXNews';
import { XNewsStory } from '@/types';
import { Newspaper, Sparkles, TrendingUp, TrendingDown, ExternalLink, Filter, Search } from 'lucide-react';

interface NewsStreamProps {
  limit?: number;
  filterCompany?: string;
}

export const NewsStream: React.FC<NewsStreamProps> = ({ limit, filterCompany }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  let stories = MOCK_XNEWS_STORIES;
  if (filterCompany) {
    stories = stories.filter(s => s.relatedCompanies.includes(filterCompany));
  }
  if (selectedCategory !== 'All') {
    stories = stories.filter(s => s.category === selectedCategory);
  }
  if (searchTerm) {
    stories = stories.filter(
      s =>
        s.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (limit) {
    stories = stories.slice(0, limit);
  }

  const getUrgencyBadge = (urgency: XNewsStory['urgency']) => {
    switch (urgency) {
      case 'FLASH':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'BREAKING':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'ANALYSIS':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="space-y-4">
      
      {/* Search & Filter Header */}
      {!limit && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search xnews real-time Bloomberg headlines..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Corporate', 'Macro', 'Crypto', 'Tech'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Headline Stream List */}
      <div className="space-y-3">
        {stories.map(story => {
          const isBullish = story.sentimentScore >= 0;
          return (
            <div
              key={story.id}
              className="p-5 rounded-2xl glass-panel glass-panel-hover border border-slate-800 space-y-3 group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold ${getUrgencyBadge(story.urgency)}`}>
                    {story.urgency}
                  </span>
                  <span className="font-mono text-slate-400 text-[11px]">{story.source}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-500 text-[10px]">{story.timestamp}</span>
                </div>

                {/* AI Sentiment Score Badge */}
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 border ${
                      isBullish
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                        : 'bg-red-500/10 text-red-300 border-red-500/30'
                    }`}
                  >
                    {isBullish ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <TrendingDown className="w-3 h-3 text-red-400" />}
                    <span>{story.sentimentLabel} ({story.sentimentScore >= 0 ? `+${story.sentimentScore}` : story.sentimentScore})</span>
                  </span>

                  <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Impact {story.impactScore}/100
                  </span>
                </div>
              </div>

              <h4 className="font-extrabold text-sm sm:text-base text-slate-100 group-hover:text-blue-400 transition-colors leading-snug">
                {story.headline}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">{story.summary}</p>

              {/* Tickers */}
              <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-500 font-bold">Tickers:</span>
                  {story.relatedTickers.map(tk => (
                    <span key={tk} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] font-bold text-blue-400">
                      ${tk}
                    </span>
                  ))}
                </div>

                <a
                  href={story.url}
                  className="text-[11px] font-bold text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>Full Wire Story</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
