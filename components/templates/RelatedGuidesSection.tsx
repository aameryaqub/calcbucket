import React from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { ALL_GUIDE_ARTICLES } from '@/data/guides';

export default function RelatedGuidesSection({ slugs }: { slugs: string[] }) {
  const guides = ALL_GUIDE_ARTICLES.filter(g => slugs.includes(g.slug));
  if (guides.length === 0) return null;

  return (
    <section className="space-y-3" aria-label="Related Step-by-Step Guides">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="font-headline text-lg font-bold text-on-surface">
          Related Step-by-Step Guides
        </h2>
        <Link href="/guides" className="text-xs font-semibold text-secondary hover:underline">
          All STEM Guides →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {guides.map(g => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group bg-white border border-outline-variant rounded-xl p-4 shadow-card hover:border-secondary transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary">
                  <BookOpen className="w-3.5 h-3.5" />
                  {g.category}
                </span>
                <span className="text-[11px] font-mono text-on-surface/55">{g.readTime}</span>
              </div>
              <h3 className="font-headline font-semibold text-sm text-primary group-hover:text-secondary transition-colors mb-1">
                {g.title}
              </h3>
              <p className="text-xs text-on-surface/70 line-clamp-2">{g.summary}</p>
            </div>
            <div className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-secondary group-hover:underline">
              Read Guide
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
