'use client';

import React, { useState } from 'react';
import { Code, Play, Check, Copy, Key, Server } from 'lucide-react';
import { MOCK_COMPANIES } from '@/data/mockCompanies';
import { MOCK_OPENBB_ASSETS } from '@/data/mockOpenBB';
import { MOCK_XNEWS_STORIES } from '@/data/mockXNews';

export default function DevelopersPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<'companies' | 'openbb' | 'xnews' | 'proof'>('companies');
  const [apiResult, setApiResult] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const endpoints = [
    {
      id: 'companies' as const,
      method: 'GET',
      path: '/api/v1/companies',
      description: 'List tracked companies with dynamic growth scores & metric history',
    },
    {
      id: 'openbb' as const,
      method: 'GET',
      path: '/api/v1/openbb/market',
      description: 'Fetch multi-asset OpenBB equities, crypto, FX, macro indicators & P/E ratios',
    },
    {
      id: 'xnews' as const,
      method: 'GET',
      path: '/api/v1/xnews/feed',
      description: 'Stream xnews Bloomberg-style headlines with AI sentiment scores & ticker tags',
    },
    {
      id: 'proof' as const,
      method: 'GET',
      path: '/api/v1/proof/GR-2026-08-16-00192',
      description: 'Verify dataset SHA-256 cryptographic snapshot proof & block details',
    },
  ];

  const handleRunApi = () => {
    setIsExecuting(true);
    setTimeout(() => {
      if (selectedEndpoint === 'companies') {
        setApiResult(JSON.stringify({ status: 200, total: MOCK_COMPANIES.length, data: MOCK_COMPANIES.slice(0, 2) }, null, 2));
      } else if (selectedEndpoint === 'openbb') {
        setApiResult(JSON.stringify({ status: 200, assets: MOCK_OPENBB_ASSETS.slice(0, 3) }, null, 2));
      } else if (selectedEndpoint === 'xnews') {
        setApiResult(JSON.stringify({ status: 200, headlines: MOCK_XNEWS_STORIES.slice(0, 2) }, null, 2));
      } else {
        setApiResult(JSON.stringify({
          status: 200,
          datasetId: 'GR-2026-08-16-00192',
          hash: '0x8f91a27b4e9102c38d721109a1bf042e88a091c39021e8992a77',
          verifiedOnChain: true,
          blockNumber: 19842910,
        }, null, 2));
      }
      setIsExecuting(false);
    }, 400);
  };

  const apiKey = 'fnv_live_98124a9012f49c0d1288819a8bf7710';

  return (
    <div className="space-y-8 py-2">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
          <Code className="w-4 h-4" />
          <span>Finved API Infrastructure</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">Finved Developer Portal & REST Playground</h1>
        <p className="text-xs text-slate-400 mt-1">
          Integrate OpenBB multi-asset feeds, xnews real-time headlines, AI growth scores, and GrowthProof verification directly into your software.
        </p>
      </div>

      {/* API Key Box */}
      <div className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center">
            <Key className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-100">Live Production Finved API Key</h3>
            <p className="text-xs text-slate-400 font-mono">{apiKey}</p>
          </div>
        </div>

        <button
          onClick={() => {
            navigator.clipboard.writeText(apiKey);
            setCopiedKey(true);
            setTimeout(() => setCopiedKey(false), 2000);
          }}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5"
        >
          {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedKey ? 'Key Copied!' : 'Copy API Key'}</span>
        </button>
      </div>

      {/* Interactive API Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Endpoints Picker */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <h3 className="font-extrabold text-base text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-400" />
            <span>Select API Endpoint</span>
          </h3>

          <div className="space-y-2">
            {endpoints.map(ep => (
              <button
                key={ep.id}
                onClick={() => {
                  setSelectedEndpoint(ep.id);
                  setApiResult('');
                }}
                className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                  selectedEndpoint === ep.id
                    ? 'bg-blue-600/15 border-blue-500/40 text-slate-100 shadow-md'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                    {ep.method}
                  </span>
                  <span>{ep.path}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{ep.description}</p>
              </button>
            ))}
          </div>

          <button
            onClick={handleRunApi}
            disabled={isExecuting}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Execute Test Request</span>
          </button>
        </div>

        {/* JSON Output Viewer */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-extrabold text-sm text-white">HTTP Response Payload</span>
              <span className="text-[10px] font-mono text-emerald-400">200 OK</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-emerald-300 overflow-x-auto min-h-[220px] max-h-[350px]">
              {apiResult ? (
                <pre>{apiResult}</pre>
              ) : (
                <span className="text-slate-600 italic">Click &quot;Execute Test Request&quot; to simulate real-time API response...</span>
              )}
            </div>
          </div>

          <div className="text-[11px] text-slate-400 flex items-center justify-between pt-2 border-t border-slate-800">
            <span>Rate Limit: 10,000 req/min</span>
            <span>Format: Application/JSON</span>
          </div>
        </div>

      </div>

    </div>
  );
}
