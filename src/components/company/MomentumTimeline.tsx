'use client';

import React from 'react';
import { MilestoneTimelineItem } from '@/types';
import { DollarSign, Users, Globe, Handshake, Zap, Shield, Flame } from 'lucide-react';

interface MomentumTimelineProps {
  timeline: MilestoneTimelineItem[];
}

export const MomentumTimeline: React.FC<MomentumTimelineProps> = ({ timeline }) => {
  const getCategoryIcon = (cat: MilestoneTimelineItem['category']) => {
    switch (cat) {
      case 'Funding':
        return <DollarSign className="w-4 h-4 text-emerald-400" />;
      case 'Hiring':
        return <Users className="w-4 h-4 text-cyan-400" />;
      case 'Expansion':
        return <Globe className="w-4 h-4 text-purple-400" />;
      case 'Partnership':
        return <Handshake className="w-4 h-4 text-blue-400" />;
      case 'Product':
        return <Zap className="w-4 h-4 text-amber-400" />;
      default:
        return <Flame className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
      {timeline.map((item, idx) => (
        <div key={idx} className="relative group">
          
          {/* Timeline Dot Icon */}
          <div className="absolute -left-6 top-0 w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-md">
            {getCategoryIcon(item.category)}
          </div>

          {/* Timeline Card */}
          <div className="p-4 rounded-xl glass-panel border border-slate-800 space-y-1 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">{item.date}</span>
              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-semibold border border-blue-500/20 text-[10px]">
                Impact {item.impactScore}/100
              </span>
            </div>
            <h4 className="font-extrabold text-sm text-slate-100">{item.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
