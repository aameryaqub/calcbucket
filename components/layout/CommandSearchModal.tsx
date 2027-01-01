'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X, ArrowRight } from 'lucide-react';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import { PSEO_VARIATIONS } from '@/data/calculators-seo';
import { ALL_GUIDE_ARTICLES } from '@/data/guides';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const EXTRA_ROUTES = [
  { id: 'hub-calculus', name: 'Calculus & Analysis Hub', slug: '/calculus', category: 'Discipline', description: 'Derivatives, integrals, graphing, and transcendental math.' },
  { id: 'hub-linear', name: 'Linear Algebra & Matrices Hub', slug: '/linear-algebra', category: 'Discipline', description: 'Matrix determinants, inverses, RREF, and linear systems.' },
  { id: 'hub-physics', name: 'Applied Physics & Mechanics Hub', slug: '/physics', category: 'Discipline', description: "Ohm's law, kinematics, force, energy, and gas laws." },
  { id: 'hub-cs', name: 'Computer Systems & Bitwise ALU Hub', slug: '/computer-systems', category: 'Discipline', description: '64-bit programmer logic, hex/bin, and scientific notation.' },
  { id: 'ref-constants', name: 'CODATA 2022 Physical Constants', slug: '/constants', category: 'Reference', description: 'Exact SI and CODATA 2022 physical constants.' },
  { id: 'ref-privacy', name: 'Student Data Privacy Policy', slug: '/privacy-policy', category: 'Governance', description: 'FERPA/COPPA client-side privacy policy.' },
  { id: 'ref-integrity', name: 'Academic Integrity Policy', slug: '/academic-integrity', category: 'Governance', description: 'Guidelines for transparent STEM learning.' },
];

export default function CommandSearchModal({ open, onClose }: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...ALL_CALCULATORS.map(c => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        category: c.category,
        description: c.description,
      })),
      ...PSEO_VARIATIONS.map(v => ({
        id: `pseo-${v.variation}`,
        name: v.h1,
        slug: v.slug,
        category: v.category,
        description: v.metaDescription,
      })),
      ...ALL_GUIDE_ARTICLES.map(g => ({
        id: `guide-${g.slug}`,
        name: g.title,
        slug: `/guides/${g.slug}`,
        category: `Guide · ${g.category}`,
        description: g.summary,
      })),
      ...EXTRA_ROUTES,
    ];
    if (!q) return all.slice(0, 10);
    return all
      .filter(
        item =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-primary/40 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search calculators and pages"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-outline-variant shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-outline-variant/60">
          <Search className="w-4 h-4 text-on-surface-variant flex-shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && items.length > 0) {
                router.push(items[0].slug);
                onClose();
              }
            }}
            placeholder="Search 45+ calculators, STEM hubs, or constants..."
            className="flex-1 text-sm bg-transparent focus:outline-none text-on-surface"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-outline-variant/30">
          {items.length > 0 ? (
            items.map(item => (
              <Link
                key={item.id}
                href={item.slug}
                onClick={onClose}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface-container-low transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-headline font-semibold text-sm text-primary truncate">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-50 text-brand-500">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface/60 truncate mt-0.5">{item.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-secondary flex-shrink-0" />
              </Link>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-sm text-on-surface/60">
              No matching calculators found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-surface-container-low border-t border-outline-variant/50 flex items-center justify-between text-[11px] text-on-surface/60">
          <span>Press Enter to open top result</span>
          <Link href="/calculators" onClick={onClose} className="text-secondary font-medium hover:underline">
            Browse full directory →
          </Link>
        </div>
      </div>
    </div>
  );
}
