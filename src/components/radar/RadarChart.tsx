'use client';

import React from 'react';
import { 
  Radar, 
  RadarChart as RechartsRadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { GrowthScoreBreakdown } from '@/types';

interface RadarChartProps {
  breakdown: GrowthScoreBreakdown;
  companyName: string;
}

export const RadarChart: React.FC<RadarChartProps> = ({ breakdown, companyName }) => {
  const data = [
    { subject: 'Revenue', score: breakdown.revenueMomentum, fullMark: 100 },
    { subject: 'Funding', score: breakdown.fundingMomentum, fullMark: 100 },
    { subject: 'Hiring', score: breakdown.hiringMomentum, fullMark: 100 },
    { subject: 'Product', score: breakdown.productMomentum, fullMark: 100 },
    { subject: 'Market Share', score: breakdown.marketMomentum, fullMark: 100 },
    { subject: 'Investor Power', score: breakdown.investorMomentum, fullMark: 100 },
    { subject: 'Dev Velocity', score: breakdown.developerActivity, fullMark: 100 },
  ];

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#334155" strokeDasharray="3 3" />
          <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
          <Radar
            name={companyName}
            dataKey="score"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.35}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0f172a',
              borderColor: '#334155',
              borderRadius: '12px',
              color: '#f8fafc',
              fontSize: '12px',
            }}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  );
};
