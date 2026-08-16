'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  Search, 
  ChevronDown, 
  Menu, 
  X, 
  Wallet,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Newspaper
} from 'lucide-react';
import { CommandPalette } from '@/components/ui/CommandPalette';

export const Navbar: React.FC = () => {
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState('Production (Main)');
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);

  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/terminal', label: 'Terminal (OpenBB)', icon: Cpu },
    { href: '/news', label: 'News (xnews)', icon: Newspaper },
    { href: '/radar', label: 'Growth Radar' },
    { href: '/ai-agent', label: 'AI Copilot' },
    { href: '/industry', label: 'Industry Radar' },
    { href: '/proof', label: 'GrowthProof' },
    { href: '/reputation', label: 'Marketplace' },
    { href: '/alerts', label: 'Alerts' },
    { href: '/developers', label: 'Developers' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Finved Brand Logo & Workspace Switcher */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-0.5 group-hover:scale-105 transition-all shadow-lg shadow-blue-600/20">
                <Image
                  src="/logo.png"
                  alt="Finved Logo"
                  width={36}
                  height={36}
                  className="object-contain w-full h-full rounded-lg"
                  priority
                />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white flex items-center gap-0.5">
                  Fin<span className="text-emerald-400">ved</span>
                </span>
                <span className="hidden sm:block text-[9px] uppercase tracking-widest text-slate-400 font-bold -mt-1">
                  Find. Understand. Invest.
                </span>
              </div>
            </Link>

            {/* Environment Workspace Dropdown */}
            <div className="hidden lg:relative lg:block">
              <button
                onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{activeWorkspace}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showWorkspaceDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 rounded-xl glass-panel border border-slate-800 p-1.5 shadow-2xl z-50">
                  <div className="px-2 py-1 text-[10px] uppercase font-bold text-slate-500">
                    Select Workspace
                  </div>
                  {['Production (Main)', 'Staging (Preview)', 'Development (Sandbox)'].map(ws => (
                    <button
                      key={ws}
                      onClick={() => {
                        setActiveWorkspace(ws);
                        setShowWorkspaceDropdown(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:bg-blue-600/20 hover:text-blue-400 flex items-center justify-between"
                    >
                      <span>{ws}</span>
                      {activeWorkspace === ws && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Search Button (Triggers Command Palette) */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setIsCmdOpen(true)}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 text-xs hover:border-slate-700 hover:text-slate-200 transition-all shadow-inner"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-blue-400" />
                <span>Search Finved assets, OpenBB macro, xnews, companies...</span>
              </div>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-400">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Actions & Navigation Links */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCmdOpen(true)}
              className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wallet Connect Simulation */}
            <button
              onClick={() => setIsWalletConnected(!isWalletConnected)}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                isWalletConnected
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                  : 'glass-button text-slate-100'
              }`}
            >
              <Wallet className="w-4 h-4 text-blue-400" />
              <span>{isWalletConnected ? '0x8f91...72ab' : 'Connect Wallet'}</span>
            </button>

            {/* Launch App CTA */}
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-extrabold text-xs shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-1.5"
            >
              <span>Launch App</span>
              <TrendingUp className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Sub-Navigation Bar for Desktop */}
        <div className="hidden lg:block border-t border-slate-800/60 bg-slate-950/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-1 overflow-x-auto py-1">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-slate-950 p-4 space-y-2 animate-in slide-in-from-top duration-200">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  pathname === link.href
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Global Command Palette */}
      <CommandPalette isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} />
    </>
  );
};
