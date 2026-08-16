import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GrowthTier } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getTierColor(tier: GrowthTier): {
  bg: string;
  text: string;
  border: string;
  badgeBg: string;
} {
  switch (tier) {
    case 'Exceptional':
      return {
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-400',
        border: 'border-emerald-500/30',
        badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      };
    case 'Strong':
      return {
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        border: 'border-blue-500/30',
        badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
      };
    case 'Growing':
      return {
        bg: 'bg-cyan-500/10',
        text: 'text-cyan-400',
        border: 'border-cyan-500/30',
        badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      };
    case 'Watch':
      return {
        bg: 'bg-amber-500/10',
        text: 'text-amber-400',
        border: 'border-amber-500/30',
        badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      };
    case 'Weak':
      return {
        bg: 'bg-orange-500/10',
        text: 'text-orange-400',
        border: 'border-orange-500/30',
        badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      };
    case 'Declining':
      return {
        bg: 'bg-red-500/10',
        text: 'text-red-400',
        border: 'border-red-500/30',
        badgeBg: 'bg-red-500/20 text-red-300 border-red-500/40',
      };
    default:
      return {
        bg: 'bg-slate-500/10',
        text: 'text-slate-400',
        border: 'border-slate-500/30',
        badgeBg: 'bg-slate-500/20 text-slate-300 border-slate-500/40',
      };
  }
}

export function formatCurrency(amount: string | number): string {
  if (typeof amount === 'number') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return amount;
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function getTierFromScore(score: number): GrowthTier {
  if (score >= 90) return 'Exceptional';
  if (score >= 75) return 'Strong';
  if (score >= 60) return 'Growing';
  if (score >= 40) return 'Watch';
  if (score >= 20) return 'Weak';
  return 'Declining';
}
