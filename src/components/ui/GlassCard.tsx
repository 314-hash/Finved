import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glow?: 'blue' | 'emerald' | 'purple' | 'none';
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  className,
  hoverEffect = true,
  glow = 'none',
  children,
  ...props
}) => {
  const glowClasses = {
    none: '',
    blue: 'glow-blue border-blue-500/30',
    emerald: 'glow-emerald border-emerald-500/30',
    purple: 'glow-purple border-purple-500/30',
  };

  return (
    <div
      className={cn(
        'rounded-2xl glass-panel p-6 relative overflow-hidden transition-all duration-300',
        hoverEffect && 'glass-panel-hover',
        glowClasses[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
