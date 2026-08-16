'use client';

import React from 'react';
import { NewsStream } from '@/components/news/NewsStream';
import { SentimentChart } from '@/components/news/SentimentChart';
import { Newspaper, Sparkles, Globe, ExternalLink } from 'lucide-react';

export default function NewsPage() {
  return (
    <div className="space-y-8 py-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Newspaper className="w-4 h-4" />
            <span>xnews Real-Time Telemetry</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">xnews Bloomberg-Style News Terminal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Stream breaking wire headlines with AI-quantified bullish/bearish sentiment scoring and ticker entity tagging.
          </p>
        </div>

        <a
          href="https://github.com/xbbg-org/xnews"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
        >
          <Globe className="w-4 h-4 text-emerald-400" />
          <span>xnews GitHub Repository</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </a>
      </div>

      <SentimentChart />
      <NewsStream />
    </div>
  );
}
