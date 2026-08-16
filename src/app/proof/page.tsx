'use client';

import React from 'react';
import { HashVerifier } from '@/components/proof/HashVerifier';
import { ShieldCheck, Lock } from 'lucide-react';

export default function ProofPage() {
  return (
    <div className="space-y-8 py-2">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Blockchain Provenance Layer</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">GrowthProof Provenance</h1>
        <p className="text-xs text-slate-400 mt-1">
          Cryptographically verify off-chain research datasets against on-chain SHA-256 state proofs.
        </p>
      </div>

      <HashVerifier />
    </div>
  );
}
