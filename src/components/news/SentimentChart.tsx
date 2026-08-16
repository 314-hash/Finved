'use client';

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Newspaper, Sparkles, TrendingUp } from 'lucide-react';

export const SentimentChart: React.FC = () => {
  const sentimentHistory = [
    { time: '08:00', sentiment: 0.45, bullishRatio: 65 },
    { time: '10:00', sentiment: 0.62, bullishRatio: 74 },
    { time: '12:00', sentiment: 0.78, bullishRatio: 82 },
    { time: '14:00', sentiment: 0.54, bullishRatio: 70 },
    { time: '16:00', sentiment: 0.88, bullishRatio: 89 },
    { time: '18:00', sentiment: 0.82, bullishRatio: 85 },
  ];

  return (
    <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="font-extrabold text-base text-white">xnews Quantified AI Sentiment Index</h3>
            <p className="text-xs text-slate-400">Real-time NLP sentiment extraction across global financial news</p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
          Net Sentiment: +0.82 Bullish
        </span>
      </div>

      <div className="w-full h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sentimentHistory}>
            <defs>
              <linearGradient id="sentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 1]} stroke="#64748b" tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '12px',
                color: '#f8fafc',
                fontSize: '12px',
              }}
            />
            <Area type="monotone" dataKey="sentiment" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#sentGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
