'use client';

import React, { useState } from 'react';
import { computeSha256 } from '@/lib/hash';
import { MOCK_PROOFS } from '@/data/mockProofs';
import { ShieldCheck, Search, CheckCircle2, Lock, FileCode, Copy, Check } from 'lucide-react';

export const HashVerifier: React.FC = () => {
  const [selectedProof, setSelectedProof] = useState(MOCK_PROOFS[0]);
  const [customData, setCustomData] = useState('');
  const [computedHash, setComputedHash] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCompute = async () => {
    if (!customData.trim()) return;
    setIsVerifying(true);
    const hash = await computeSha256(customData);
    setComputedHash(hash);
    setIsVerifying(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Proof Dataset Selector */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">GrowthProof Snapshot Inspector</h3>
              <p className="text-xs text-slate-400">Verify off-chain company research datasets against cryptographic SHA-256 proofs</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            On-Chain Status: Verified
          </span>
        </div>

        {/* Dataset Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {MOCK_PROOFS.map(proof => (
            <button
              key={proof.id}
              onClick={() => setSelectedProof(proof)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedProof.id === proof.id
                  ? 'bg-emerald-500/10 border-emerald-500/50 text-slate-100 shadow-lg shadow-emerald-500/10'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-[10px] font-mono text-emerald-400">{proof.datasetId}</div>
              <div className="font-bold text-xs text-slate-100">{proof.companyName}</div>
              <div className="text-[10px] text-slate-400 mt-1">{proof.evidenceCount} evidence items</div>
            </button>
          ))}
        </div>

        {/* Active Proof Details Box */}
        <div className="p-5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500">Cryptographic Dataset Hash (SHA-256)</span>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-emerald-400 text-[11px] mt-1">
                <span className="truncate">{selectedProof.snapshotHash}</span>
                <button onClick={() => handleCopy(selectedProof.snapshotHash)} className="p-1 hover:text-slate-200">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500">On-Chain Transaction Hash</span>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-blue-400 text-[11px] mt-1">
                <span className="truncate">{selectedProof.txHash}</span>
                <span className="text-[10px] text-slate-500 font-sans">Block #{selectedProof.blockNumber}</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 leading-relaxed text-slate-300">
            <span className="font-bold text-slate-200">Dataset Provenance Summary: </span>
            {selectedProof.dataSummary}
          </div>
        </div>
      </div>

      {/* Interactive Hash Generator Tool */}
      <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-blue-400" />
          <h4 className="font-extrabold text-sm text-white">Live Cryptographic Hashing Playground</h4>
        </div>

        <textarea
          rows={3}
          value={customData}
          onChange={e => setCustomData(e.target.value)}
          placeholder="Paste or type any dataset, research note, or funding table here to generate its SHA-256 provenance hash..."
          className="w-full bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
        />

        <div className="flex items-center justify-between">
          <button
            onClick={handleCompute}
            disabled={isVerifying || !customData.trim()}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs transition-all shadow-md"
          >
            {isVerifying ? 'Hashing...' : 'Generate SHA-256 Hash'}
          </button>

          {computedHash && (
            <div className="font-mono text-xs text-emerald-400 flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{computedHash}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
