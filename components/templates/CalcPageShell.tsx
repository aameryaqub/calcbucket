import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import AeoQuickSummary, { type AeoSummaryData } from '@/components/templates/AeoQuickSummary';
import RelatedGuidesSection from '@/components/templates/RelatedGuidesSection';
import AdSlot from '@/components/monetization/AdSlot';
import RecommendedStudyGear from '@/components/monetization/RecommendedStudyGear';
import { ALL_CALCULATORS } from '@/config/calculators.config';

interface FAQ { q: string; a: string; }
interface RelatedCalc { href: string; label: string; }

interface CalcPageShellProps {
  title: string;
  h1: string;
  intro: string;
  breadcrumbs: { label: string; href?: string }[];
  formulaBar?: React.ReactNode;
  calculator: React.ReactNode;
  aeo?: AeoSummaryData;
  theorySection?: React.ReactNode;
  faqs?: FAQ[];
  related?: RelatedCalc[];
  relatedGuides?: string[];
  disciplineHub?: { label: string; href: string };
  jsonLd?: object;
  showAdSlots?: boolean;
  showAffiliate?: boolean;
}

export function calcPageMetadata(title: string, description: string, slug: string): Metadata {
  const url = slug === '/' ? 'https://calcbucket.com' : `https://calcbucket.com${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'CalcBucket',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default function CalcPageShell({
  title,
  h1,
  intro,
  breadcrumbs,
  formulaBar,
  calculator,
  aeo,
  theorySection,
  faqs,
  related,
  relatedGuides,
  disciplineHub,
  jsonLd,
  showAdSlots = true,
  showAffiliate = true,
}: CalcPageShellProps) {
  const matchedCalc = !aeo
    ? ALL_CALCULATORS.find(
        c =>
          c.name.toLowerCase() === h1.toLowerCase() ||
          (jsonLd && 'url' in jsonLd && typeof jsonLd.url === 'string' && jsonLd.url.endsWith(c.slug))
      )
    : undefined;

  const resolvedAeo: AeoSummaryData | undefined =
    aeo ??
    (matchedCalc
      ? {
          definition: `${matchedCalc.name} is a deterministic STEM tool that computes ${matchedCalc.description.charAt(0).toLowerCase()}${matchedCalc.description.slice(1)} All intermediate steps and exact results are evaluated client-side with zero telemetry.`,
          formulaLatex: matchedCalc.primaryFormula,
          steps: [
            'Enter your known input values and select the appropriate units or mode.',
            'Click Calculate / Solve to execute the arbitrary-precision formula.',
            'Review the exact result, step-by-step derivation, and related STEM tools.',
          ],
        }
      : undefined);
  const breadcrumbListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.label,
      ...(b.href ? { item: b.href === '/' ? 'https://calcbucket.com' : `https://calcbucket.com${b.href}` } : {}),
    })),
  };

  const faqPageJsonLd =
    faqs && faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Any',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              ...jsonLd,
            }),
          }}
        />
      )}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListJsonLd) }}
      />
      {faqPageJsonLd && (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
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
                  <li>
                    {b.href ? (
                      <Link href={b.href} className="hover:text-white">
                        {b.label}
                      </Link>
                    ) : (
                      <span className="text-white font-medium" aria-current="page">
                        {b.label}
                      </span>
                    )}
                  </li>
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
        {showAdSlots && <AdSlot variant="sidebar" />}
        {resolvedAeo && <AeoQuickSummary title={h1} data={resolvedAeo} />}
        {theorySection}
        {showAffiliate && <RecommendedStudyGear />}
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
        {relatedGuides && relatedGuides.length > 0 && (
          <RelatedGuidesSection slugs={relatedGuides} />
        )}
        {(related && related.length > 0) || disciplineHub ? (
          <section className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-headline text-lg font-bold text-on-surface">Related Calculators</h2>
              {disciplineHub && (
                <Link
                  href={disciplineHub.href}
                  className="text-xs font-semibold text-secondary hover:underline"
                >
                  STEM Discipline Hub: {disciplineHub.label} →
                </Link>
              )}
            </div>
            {related && related.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {related.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="px-4 py-3 rounded-xl bg-white border border-outline-variant text-sm font-medium text-primary hover:bg-surface-container-low hover:border-secondary transition-colors"
                  >
                    {label} →
                  </Link>
                ))}
              </div>
            )}
          </section>
        ) : null}
      </div>
    </>
  );
}
