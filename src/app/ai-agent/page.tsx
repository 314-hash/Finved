'use client';

import React from 'react';
import { AgentChat } from '@/components/ai/AgentChat';
import { AgentOrchestrator } from '@/components/ai/AgentOrchestrator';
import { Sparkles, Cpu } from 'lucide-react';

export default function AIAgentPage() {
  return (
    <div className="space-y-8 py-2">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Natural Language Research Workspace</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">AI Copilot & Autonomous Agents</h1>
        <p className="text-xs text-slate-400 mt-1">
          Perform complex company due diligence using natural language prompts powered by specialized micro-agents.
        </p>
      </div>

      <AgentOrchestrator />
      <AgentChat />
    </div>
  );
}
