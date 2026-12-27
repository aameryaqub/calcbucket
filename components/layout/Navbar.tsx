'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, History, Bookmark, Sparkles, Binary } from 'lucide-react';
import type { AngleMode } from '@/lib/engine/numerical';
import CommandSearchModal from '@/components/layout/CommandSearchModal';

interface NavbarProps {
  angleMode?: AngleMode;
  onToggleAngleMode?: () => void;
  onOpenHistory?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  angleMode = 'DEG',
  onToggleAngleMode,
  onOpenHistory,
}) => {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
    <header className="sticky top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(16,42,67,0.06)]">
      <div className="h-16 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand & Monogram */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-primary-container text-white flex items-center justify-center font-mono font-bold text-lg shadow-[0_2px_6px_rgba(16,42,67,0.12)]">
              ∑
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-headline font-bold text-lg tracking-tight text-primary leading-tight">
                  CalcBucket
                </span>
                <span className="rounded bg-brand-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-secondary">
                  CAS v4.8
                </span>
              </div>
              <span className="font-sans text-[10px] text-secondary tracking-wide uppercase leading-none font-semibold hidden sm:block">
                Free &amp; Accurate STEM
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Main Navigation">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs sm:text-sm ${
                pathname === '/' ? 'bg-primary-container text-white font-semibold' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              Scientific
            </Link>
            <Link
              href="/calculators"
              className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs sm:text-sm flex items-center gap-1.5 ${
                pathname === '/calculators' ? 'bg-primary-container text-white font-semibold' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              All Calculators
              <span className="rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-mono px-1.5 py-0.2 font-bold">
                40+
              </span>
            </Link>
            <Link
              href="/calculators/quadratic-formula"
              className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs sm:text-sm ${
                pathname === '/calculators/quadratic-formula' || pathname === '/quadratic' ? 'bg-primary-container text-white font-semibold' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              Quadratic
            </Link>
            <Link
              href="/calculators/ohms-law"
              className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs sm:text-sm ${
                pathname === '/calculators/ohms-law' || pathname === '/physics/ohms-law' ? 'bg-primary-container text-white font-semibold' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              Ohm&apos;s Law
            </Link>
            <Link
              href="/guides"
              className={`px-3 py-1.5 rounded-lg transition-colors font-medium text-xs sm:text-sm ${
                pathname === '/guides' ? 'bg-primary-container text-white font-semibold' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`}
            >
              Guides
            </Link>
          </nav>
        </div>

        {/* Right Action Utilities */}
        <div className="flex items-center gap-3">
          {/* Quick Search Bar Hook */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden sm:flex items-center bg-surface-container-low rounded-xl px-3 py-1.5 w-44 lg:w-56 text-on-surface-variant hover:border-secondary border border-transparent transition-all shadow-sm text-left"
          >
            <Search className="w-4 h-4 mr-2 text-on-surface-variant" />
            <span className="font-sans text-xs flex-1 select-none">Search 45+ tools...</span>
            <kbd className="font-mono text-[10px] bg-white text-on-surface-variant px-1.5 py-0.5 rounded shadow-[0_1px_2px_rgba(16,42,67,0.06)] font-semibold border border-outline-variant/40">
              ⌘K
            </kbd>
          </button>

          {/* Angular DEG / RAD Toggle */}
          <div className="flex items-center gap-0.5 bg-surface-container-low p-1 rounded-xl border border-outline-variant/40">
            <button
              type="button"
              onClick={onToggleAngleMode}
              className={`px-2.5 py-1 font-mono text-xs font-bold rounded transition-all ${
                angleMode === 'DEG'
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              aria-pressed={angleMode === 'DEG'}
              title="Toggle to Radian mode"
            >
              DEG
            </button>
            <button
              type="button"
              onClick={onToggleAngleMode}
              className={`px-2.5 py-1 font-mono text-xs font-bold rounded transition-all ${
                angleMode === 'RAD'
                  ? 'bg-primary-container text-white shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              aria-pressed={angleMode === 'RAD'}
              title="Toggle to Degree mode"
            >
              RAD
            </button>
          </div>

          {/* History Drawer Trigger */}
          {onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              aria-label="Toggle calculation history tape"
              className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors border border-outline-variant/30"
              title="Calculation History"
            >
              <History className="w-4 h-4" />
            </button>
          )}

          {/* Academic Integrity Status Pill */}
          <div className="hidden xl:flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Deterministic CAS
          </div>
        </div>
      </div>
    </header>
    <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};


export default Navbar;
