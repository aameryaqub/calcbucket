import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

interface FAQ { q: string; a: string; }
interface RelatedCalc { href: string; label: string; }

interface CalcPageShellProps {
  title: string;
  h1: string;
  intro: string;
  breadcrumbs: { label: string; href?: string }[];
  formulaBar?: React.ReactNode;
  calculator: React.ReactNode;
  theorySection?: React.ReactNode;
  faqs?: FAQ[];
  related?: RelatedCalc[];
  jsonLd?: object;
}

export function calcPageMetadata(title: string, description: string, slug: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `https://calcbucket.com${slug}` },
    openGraph: { title, description, url: `https://calcbucket.com${slug}` },
  };
}

export default function CalcPageShell({
  title, h1, intro, breadcrumbs, formulaBar, calculator, theorySection, faqs, related, jsonLd,
}: CalcPageShellProps) {
  return (
    <>
      {jsonLd && (
        <script type="application/ld+json" suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', applicationCategory: 'EducationalApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, ...jsonLd }) }}
        />
      )}

      {/* Hero header */}
      <div className="bg-primary-container py-8">
        <div className="max-w-5xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70 flex-wrap">
              {breadcrumbs.map((b, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <li aria-hidden>/</li>}
                  <li>{b.href ? <Link href={b.href} className="hover:text-white">{b.label}</Link> : <span className="text-white font-medium" aria-current="page">{b.label}</span>}</li>
                </React.Fragment>
              ))}
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">{h1}</h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">{intro}</p>
        </div>
      </div>

      {formulaBar && (
        <div className="bg-white border-b border-outline-variant">
          <div className="max-w-5xl mx-auto px-4 py-4 overflow-x-auto">{formulaBar}</div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {calculator}
        {theorySection}
        {faqs && faqs.length > 0 && (
          <section>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-4">Frequently Asked Questions</h2>
            <dl className="space-y-3">
              {faqs.map(({ q, a }) => (
                <div key={q} className="border border-outline-variant rounded-xl p-5 bg-white shadow-card">
                  <dt className="font-semibold text-on-surface mb-1">{q}</dt>
                  <dd className="text-sm text-on-surface/70 leading-relaxed">{a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {related && related.length > 0 && (
          <section>
            <h2 className="font-headline text-lg font-bold text-on-surface mb-3">Related Calculators</h2>
            <div className="flex gap-3 flex-wrap">
              {related.map(({ href, label }) => (
                <Link key={href} href={href} className="px-4 py-2 rounded-xl bg-white border border-outline-variant text-sm font-medium hover:bg-surface-container-low hover:border-secondary transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
