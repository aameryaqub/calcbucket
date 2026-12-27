'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { CalculatorMetadata } from '@/config/calculators.config';

const CATEGORIES = [
  'All',
  'Flagship',
  'Algebra',
  'Calculus',
  'Statistics',
  'Physics',
  'Computer Science',
  'Converters',
] as const;

const DISCIPLINE_LINKS = [
  { label: 'Calculus Hub', href: '/calculus' },
  { label: 'Linear Algebra Hub', href: '/linear-algebra' },
  { label: 'Physics Hub', href: '/physics' },
  { label: 'Computer Systems Hub', href: '/computer-systems' },
];

export default function CalculatorsDirectoryClient({
  calculators,
}: {
  calculators: CalculatorMetadata[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? calculators
      : calculators.filter(c => c.category === selectedCategory);

  return (
    <>
      <div className="sticky top-16 bg-white/95 backdrop-blur border-b border-outline-variant z-10">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
          <div className="flex gap-2" role="tablist" aria-label="Filter calculators by category">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary-container text-white border-primary-container'
                    : 'border-outline-variant hover:bg-surface-container-low text-on-surface'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            {DISCIPLINE_LINKS.map(d => (
              <Link
                key={d.href}
                href={d.href}
                className="text-xs font-medium text-secondary hover:underline px-2 py-1 rounded-md hover:bg-surface-container-low"
              >
                {d.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(calc => (
            <Link
              key={calc.id}
              href={calc.slug}
              className="group bg-white border border-outline-variant rounded-xl p-5 shadow-card hover:shadow-elevated hover:border-secondary transition-all"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h2 className="font-headline font-semibold text-sm text-on-surface group-hover:text-secondary transition-colors leading-snug">
                  {calc.name}
                </h2>
                <span className="flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-brand-50 text-brand-500">
                  {calc.badge ?? calc.category}
                </span>
              </div>
              <p className="text-xs text-on-surface/60 leading-relaxed">{calc.description}</p>
              <div className="mt-3 text-xs font-medium text-secondary group-hover:underline">Open →</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
