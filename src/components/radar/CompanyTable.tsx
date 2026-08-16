'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Company } from '@/types';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { Search, ArrowUpDown, ExternalLink, ShieldCheck, TrendingUp, Users, DollarSign, Sparkles } from 'lucide-react';

interface CompanyTableProps {
  companies: Company[];
}

export const CompanyTable: React.FC<CompanyTableProps> = ({ companies }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [sortField, setSortField] = useState<'growthScore' | 'momentum90d' | 'hiringGrowth90d' | 'employees'>('growthScore');
  const [sortAsc, setSortAsc] = useState(false);

  const sectors = ['All', ...Array.from(new Set(companies.map(c => c.sector)))];

  const filtered = companies
    .filter(c => {
      const matchSearch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.sector.toLowerCase().includes(searchTerm.toLowerCase());
      const matchSector = sectorFilter === 'All' || c.sector === sectorFilter;
      return matchSearch && matchSector;
    })
    .sort((a, b) => {
      const valA = a[sortField] ?? 0;
      const valB = b[sortField] ?? 0;
      return sortAsc ? valA - valB : valB - valA;
    });

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Sector Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl glass-panel border border-slate-800">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Filter companies by name, sector, or keyword..."
            className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Sector:</span>
          {sectors.map(sec => (
            <button
              key={sec}
              onClick={() => setSectorFilter(sec)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                sectorFilter === sec
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-2xl glass-panel border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Company</th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-slate-200" onClick={() => handleSort('growthScore')}>
                  <div className="flex items-center gap-1">
                    <span>Growth Score</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-slate-200" onClick={() => handleSort('momentum90d')}>
                  <div className="flex items-center gap-1">
                    <span>90d Momentum</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-slate-200" onClick={() => handleSort('hiringGrowth90d')}>
                  <div className="flex items-center gap-1">
                    <span>Hiring Growth</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4">Funding & Stage</th>
                <th className="py-3.5 px-4">Proven Hash</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filtered.map(company => (
                <tr key={company.id} className="hover:bg-slate-800/40 transition-colors group">
                  
                  {/* Company Info */}
                  <td className="py-4 px-4">
                    <Link href={`/company/${company.id}`} className="flex items-center gap-3 group-hover:text-blue-400 transition-colors">
                      <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">{company.logo}</span>
                      <div>
                        <div className="font-extrabold text-sm text-slate-100 flex items-center gap-1.5">
                          <span>{company.name}</span>
                          <span className="text-[10px] font-normal text-slate-400 px-1.5 py-0.5 rounded bg-slate-800">
                            {company.sector}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs mt-0.5">
                          {company.tagline}
                        </p>
                      </div>
                    </Link>
                  </td>

                  {/* Growth Score Badge */}
                  <td className="py-4 px-4">
                    <GrowthScoreBadge
                      score={company.growthScore}
                      momentum={company.momentum90d}
                      breakdown={company.growthBreakdown}
                    />
                  </td>

                  {/* 90d Momentum Indicator */}
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                      <TrendingUp className="w-3.5 h-3.5" />
                      +{company.momentum90d}%
                    </span>
                  </td>

                  {/* Hiring Growth */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-200">+{company.hiringGrowth90d}%</span>
                      <span className="text-[10px] text-slate-500">{company.employees} employees</span>
                    </div>
                  </td>

                  {/* Funding */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="font-extrabold text-slate-100">{company.fundingTotal}</span>
                      <span className="text-[10px] text-slate-400">{company.lastRound} ({company.lastRoundAmount})</span>
                    </div>
                  </td>

                  {/* Blockchain Hash */}
                  <td className="py-4 px-4 font-mono text-[10px] text-emerald-400/90">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      {company.verifiedProofHash.slice(0, 8)}...
                    </span>
                  </td>

                  {/* Action Link */}
                  <td className="py-4 px-4 text-right">
                    <Link
                      href={`/company/${company.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-blue-300 font-semibold text-xs transition-all border border-blue-500/30"
                    >
                      <span>Analyze</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
