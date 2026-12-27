'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import type { GuideArticle, GuideCategory } from '@/data/guides';

const CATEGORIES: ('All' | GuideCategory)[] = [
  'All',
  'Algebra',
  'Physics & Circuits',
  'Calculus',
  'Scientific Notation',
];

export default function GuidesDirectoryClient({ guides }: { guides: GuideArticle[] }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GuideCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = guides.filter(g => {
    const matchesCat = selectedCategory === 'All' || g.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <>
      <div className="bg-white border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-none" role="tablist" aria-label="Filter guides by category">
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-on-surface/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search STEM guides..."
              aria-label="Search STEM guides"
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-outline-variant text-sm focus:outline-none focus:border-secondary"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map(guide => (
              <article
                key={guide.slug}
                className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card hover:shadow-elevated hover:border-secondary transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-500">
                      {guide.category}
                    </span>
                    <span className="text-xs text-on-surface/55 font-mono">{guide.readTime}</span>
                  </div>
                  <h2 className="font-headline font-bold text-lg text-primary mb-2 leading-snug">
                    <Link href={`/guides/${guide.slug}`} className="hover:text-secondary transition-colors">
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-on-surface/75 leading-relaxed mb-4">
                    {guide.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between gap-3 flex-wrap">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Full Guide
                  </Link>
                  <Link
                    href={guide.targetCalculator.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary bg-surface-container-low px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-colors"
                  >
                    {guide.targetCalculator.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-outline-variant rounded-xl p-8 text-center text-sm text-on-surface/65">
            No STEM guides matched your filter. Try clearing the search query.
          </div>
        )}
      </div>
    </>
  );
}
