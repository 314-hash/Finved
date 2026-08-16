'use client';

import React, { useState } from 'react';
import { MOCK_ALERT_RULES, MOCK_LIVE_ALERTS } from '@/data/mockAlerts';
import { OpportunityAlertRule } from '@/types';
import { Bell, Plus, Sliders, CheckCircle2, Flame, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AlertsPage() {
  const [rules, setRules] = useState<OpportunityAlertRule[]>(MOCK_ALERT_RULES);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form State for new rule
  const [newTitle, setNewTitle] = useState('');
  const [minScore, setMinScore] = useState(80);
  const [minHiring, setMinHiring] = useState(20);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newRule: OpportunityAlertRule = {
      id: `rule-${Date.now()}`,
      title: newTitle,
      minGrowthScore: minScore,
      minHiringGrowth: minHiring,
      targetSectors: ['AI Infrastructure', 'Robotics'],
      isActive: true,
      triggersCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setRules(prev => [newRule, ...prev]);
    setShowCreateModal(false);
    setNewTitle('');
    try {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.7 } });
    } catch {}
  };

  const toggleRule = (id: string) => {
    setRules(prev =>
      prev.map(r => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
  };

  const deleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-8 py-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Bell className="w-4 h-4" />
            <span>Automated Opportunity Radar</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Intelligent Alerts & Signal Rules</h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure custom IF/THEN trigger rules to automatically catch fast-growing startups before market consensus.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Create Opportunity Rule</span>
        </button>
      </div>

      {/* Rules Grid */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-base text-white">Active Signal Trigger Rules ({rules.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rules.map(rule => (
            <div
              key={rule.id}
              className={`p-5 rounded-2xl glass-panel border transition-all space-y-3 flex flex-col justify-between ${
                rule.isActive ? 'border-amber-500/40 bg-amber-500/5' : 'border-slate-800 opacity-60'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] text-slate-500">Rule ID: {rule.id}</span>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      rule.isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {rule.isActive ? 'ACTIVE' : 'PAUSED'}
                  </button>
                </div>

                <h4 className="font-extrabold text-sm text-slate-100">{rule.title}</h4>

                <div className="p-2.5 rounded-xl bg-slate-950/80 font-mono text-[11px] text-amber-300 space-y-1">
                  <div>IF Score &gt; {rule.minGrowthScore}</div>
                  <div>AND Hiring &gt; +{rule.minHiringGrowth}%</div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">{rule.triggersCount} Signals Triggered</span>
                <button onClick={() => deleteRule(rule.id)} className="p-1 text-slate-500 hover:text-red-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Signals Log Feed */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
          <h3 className="font-extrabold text-base text-white">Live Triggered Opportunities Log</h3>
        </div>

        <div className="space-y-3">
          {MOCK_LIVE_ALERTS.map(alt => (
            <div key={alt.id} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-xl bg-slate-950 border border-slate-800">{alt.companyLogo}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-100">{alt.companyName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold">
                      Score {alt.growthScore}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-amber-300 mt-0.5">{alt.title}</p>
                  <p className="text-xs text-slate-400 line-clamp-1">{alt.description}</p>
                </div>
              </div>

              <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">{alt.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Create Rule Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl glass-panel border border-slate-700 p-6 space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <span>Create Opportunity Trigger Rule</span>
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-xs text-slate-400 hover:text-slate-200">
                Close
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. AI Infra Series A Hiring Surge > 30%"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Min Growth Score</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={minScore}
                    onChange={e => setMinScore(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Min Hiring Growth %</label>
                  <input
                    type="number"
                    min={0}
                    value={minHiring}
                    onChange={e => setMinHiring(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg hover:scale-105 transition-all"
              >
                Save Trigger Rule
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
