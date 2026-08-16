'use client';

import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import { MOCK_COMPANIES } from '@/data/mockCompanies';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  shortlist?: typeof MOCK_COMPANIES;
}

export const AgentChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Hello! I am GrowthRadar Copilot. Ask me anything about startup momentum, hiring surge companies, ZK proof networks, or request an automated research report.',
      timestamp: 'Just now',
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const suggestedPrompts = [
    'Find 5 rapidly growing AI infrastructure companies with >30% hiring growth.',
    'Which robotics startups raised Series B funding recently?',
    'Explain the growth signals for NeuralPulse AI.',
    'Compare top zero-knowledge proof protocols by developer velocity.',
  ];

  const handleSend = (query?: string) => {
    const textToSend = query || inputPrompt;
    if (!textToSend.trim()) return;

    const userMsgId = `msg-usr-${messages.length + 1}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMsg]);
    if (!query) setInputPrompt('');
    setIsAnalyzing(true);

    setTimeout(() => {
      let aiText = '';
      let shortlistMatches: typeof MOCK_COMPANIES = [];

      if (textToSend.toLowerCase().includes('ai infrastructure') || textToSend.toLowerCase().includes('ai')) {
        shortlistMatches = MOCK_COMPANIES.filter(c => c.sector.includes('AI'));
        aiText = `Scanning 18,421 global company data feeds... Identified ${shortlistMatches.length} top AI Infrastructure companies demonstrating strong momentum (+18% average growth over 90 days), high hiring expansion, and proven Series B funding backing.`;
      } else if (textToSend.toLowerCase().includes('robotics')) {
        shortlistMatches = MOCK_COMPANIES.filter(c => c.sector === 'Robotics');
        aiText = 'Analyzed humanoid and warehouse robotics companies. Atlas Robotics leads with commercial warehouse contract deployment and 28% hiring acceleration.';
      } else {
        shortlistMatches = MOCK_COMPANIES.slice(0, 3);
        aiText = `Synthesized multi-dimensional intelligence sources for your query. Found ${shortlistMatches.length} high-confidence matching opportunities with SHA-256 GrowthProof verification.`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `msg-ai-${prev.length + 1}`,
          sender: 'ai',
          text: aiText,
          timestamp: 'Just now',
          shortlist: shortlistMatches,
        }
      ]);
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[650px] rounded-2xl glass-panel border border-slate-800 shadow-2xl overflow-hidden">
      
      {/* Header */}
      <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-1.5">
              <span>GrowthRadar AI Copilot</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                Autonomous v3.4
              </span>
            </h3>
            <p className="text-[10px] text-slate-400">Powered by multi-agent company intelligence engine</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          title="Reset Chat"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Suggested Prompts Pill */}
      <div className="p-3 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">
          Suggested:
        </span>
        {suggestedPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-blue-600/20 text-slate-300 hover:text-blue-300 border border-slate-800 hover:border-blue-500/30 whitespace-nowrap transition-all text-[11px]"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
            )}

            <div
              className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'glass-panel border border-slate-800 text-slate-200 rounded-tl-none space-y-3'
              }`}
            >
              <p>{msg.text}</p>

              {/* Company Shortlist Output */}
              {msg.shortlist && msg.shortlist.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="font-bold text-slate-300 text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Identified Opportunities:</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {msg.shortlist.map(c => (
                      <div key={c.id} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{c.logo}</span>
                          <div>
                            <div className="font-bold text-slate-100">{c.name}</div>
                            <div className="text-[10px] text-slate-400">{c.sector} • {c.fundingTotal}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-extrabold text-emerald-400">Score {c.growthScore}</span>
                          <a
                            href={`/company/${c.id}`}
                            className="p-1 rounded bg-blue-600/20 text-blue-300 hover:bg-blue-600/40"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-[9px] text-slate-500 text-right">{msg.timestamp}</div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User className="w-4 h-4 text-blue-400" />
              </div>
            )}
          </div>
        ))}

        {isAnalyzing && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-400 animate-spin" />
            </div>
            <div className="px-4 py-3 rounded-2xl glass-panel border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
              <span>Orchestrating AI Agents: Scanning company datasets & SHA-256 proofs...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-900/90 border-t border-slate-800">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={e => setInputPrompt(e.target.value)}
            placeholder="Ask AI Copilot (e.g. 'Which fintechs have hiring surge > 25%?')...."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
          />
          <button
            type="submit"
            disabled={isAnalyzing || !inputPrompt.trim()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-xs transition-all shadow-lg flex items-center gap-1.5"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
