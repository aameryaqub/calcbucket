import React from 'react';
import Link from 'next/link';
import type { CalculatorMetadata } from '@/config/calculators.config';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

interface DisciplineHubShellProps {
  title: string;
  description: string;
  slug: string;
  eyebrow: string;
  calculators: CalculatorMetadata[];
  relatedDisciplines: { label: string; href: string; summary: string }[];
}

export default function DisciplineHubShell({
  title,
  description,
  slug,
  eyebrow,
  calculators,
  relatedDisciplines,
}: DisciplineHubShellProps) {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            url: `https://calcbucket.com${slug}`,
            hasPart: calculators.map(c => ({
              '@type': 'SoftwareApplication',
              name: c.name,
              url: `https://calcbucket.com${c.slug}`,
            })),
          }),
        }}
      />

      <div className="bg-primary-container py-10">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70 flex-wrap">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/calculators" className="hover:text-white">
                  All Calculators
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>
          <div className="text-xs font-mono uppercase tracking-wider text-secondary-fixed mb-2">
            {eyebrow}
          </div>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            {title}
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            {description}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {calculators.map(calc => (
            <Link
              key={calc.id}
              href={calc.slug}
              className="group bg-white border border-outline-variant rounded-xl p-5 shadow-card hover:shadow-elevated hover:border-secondary transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="font-headline font-semibold text-base text-on-surface group-hover:text-secondary transition-colors leading-snug">
                    {calc.name}
                  </h2>
                  <span className="flex-shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-50 text-brand-500">
                    {calc.category}
                  </span>
                </div>
                <p className="text-xs text-on-surface/70 leading-relaxed mb-3">
                  {calc.description}
                </p>
              </div>
              <div>
                <div className="bg-surface-container-low rounded-lg px-3 py-2 mb-3 overflow-x-auto text-xs">
                  <KaTeXBlock math={calc.primaryFormula} />
                </div>
                <div className="text-xs font-medium text-secondary group-hover:underline">
                  Open Calculator →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <section className="border-t border-outline-variant/50 pt-8">
          <h2 className="font-headline text-lg font-bold text-primary mb-4">
            Explore Other STEM Disciplines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedDisciplines.map(d => (
              <Link
                key={d.href}
                href={d.href}
                className="bg-white border border-outline-variant rounded-xl p-4 hover:border-secondary transition-colors"
              >
                <div className="font-headline font-semibold text-sm text-primary mb-1">
                  {d.label}
                </div>
                <p className="text-xs text-on-surface/70">{d.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
