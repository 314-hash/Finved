'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Sparkles, 
  Cpu, 
  ShieldCheck, 
  Award, 
  Bell, 
  Code, 
  ChevronLeft, 
  ChevronRight,
  Flame,
  Newspaper,
  Terminal as TerminalIcon
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Analytics Dashboard', icon: LayoutDashboard },
    { href: '/terminal', label: 'OpenBB Terminal', icon: TerminalIcon, badge: 'SDK' },
    { href: '/news', label: 'xnews Live Stream', icon: Newspaper, badge: 'LIVE' },
    { href: '/radar', label: 'Growth Radar', icon: TrendingUp, badge: 'HOT' },
    { href: '/ai-agent', label: 'AI Copilot', icon: Sparkles, badge: 'AI' },
    { href: '/industry', label: 'Industry Radar', icon: Cpu },
    { href: '/proof', label: 'GrowthProof', icon: ShieldCheck },
    { href: '/reputation', label: 'Reputation & Market', icon: Award },
    { href: '/alerts', label: 'Opportunity Radar', icon: Bell },
    { href: '/developers', label: 'Developer Portal', icon: Code },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-slate-800/80 bg-slate-950/90 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-800/60 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Finved Suite
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors mx-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {menuItems.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                active
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-md shadow-blue-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
              {!collapsed && (
                <div className="flex-1 flex items-center justify-between">
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                        item.badge === 'HOT'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : item.badge === 'LIVE'
                          ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Sidebar Footer Info */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-800/60 bg-slate-950/60">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-200">
              <Image src="/logo.png" alt="Finved Logo" width={16} height={16} className="rounded" />
              <span>Finved Enterprise Pro</span>
            </div>
            <p className="text-[10px] text-slate-400">
              OpenBB SDK + xnews real-time feeds active.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};
