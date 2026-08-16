'use client';

import React from 'react';
import { Company } from '@/types';
import { GrowthScoreBadge } from '@/components/ui/GrowthScoreBadge';
import { Check, ArrowUpRight } from 'lucide-react';

interface CompetitorCompareProps {
  currentCompany: Company;
  competitors: Company[];
}

export const CompetitorCompare: React.FC<CompetitorCompareProps> = ({ currentCompany, competitors }) => {
  const allCompanies = [currentCompany, ...competitors];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-2xl glass-panel border border-slate-800">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
            <tr>
              <th className="py-3 px-4">Metric / Dimension</th>
              {allCompanies.map(comp => (
                <th
                  key={comp.id}
                  className={`py-3 px-4 ${comp.id === currentCompany.id ? 'bg-blue-600/10 border-x border-blue-500/30' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{comp.logo}</span>
                    <div>
                      <div className="font-extrabold text-slate-100">{comp.name}</div>
                      {comp.id === currentCompany.id && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/30 text-blue-300">Target</span>
                      )}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Growth Score</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20' : ''}`}>
                  <GrowthScoreBadge score={c.growthScore} momentum={c.momentum90d} size="sm" />
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Hiring Growth (90d)</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 font-extrabold ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20 text-emerald-400' : ''}`}>
                  +{c.hiringGrowth90d}%
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Headcount</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20' : ''}`}>
                  {c.employees} employees
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Total Funding</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 font-bold ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20' : ''}`}>
                  {c.fundingTotal} ({c.lastRound})
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Dev Activity</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20' : ''}`}>
                  {c.githubCommitVelocity} commits/wk
                </td>
              ))}
            </tr>

            <tr>
              <td className="py-3 px-4 font-bold text-slate-400">Risk Score</td>
              {allCompanies.map(c => (
                <td key={c.id} className={`py-3 px-4 ${c.id === currentCompany.id ? 'bg-blue-600/5 border-x border-blue-500/20' : ''}`}>
                  <span className="font-semibold text-emerald-400">{c.riskScore}/100</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
