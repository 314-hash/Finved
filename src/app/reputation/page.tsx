'use client';

import React from 'react';
import { MarketplaceGrid } from '@/components/proof/MarketplaceGrid';
import { Award, ShoppingBag } from 'lucide-react';

export default function ReputationPage() {
  return (
    <div className="space-y-8 py-2">
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Research Network & Due Diligence</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">Reputation Network & Marketplace</h1>
        <p className="text-xs text-slate-400 mt-1">
          Explore verifiable researcher track records and access peer-reviewed due diligence reports.
        </p>
      </div>

      <MarketplaceGrid />
    </div>
  );
}
