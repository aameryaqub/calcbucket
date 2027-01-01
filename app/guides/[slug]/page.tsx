import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calculator } from 'lucide-react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import AdSlot from '@/components/monetization/AdSlot';
import RecommendedStudyGear from '@/components/monetization/RecommendedStudyGear';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { ALL_GUIDE_ARTICLES, getGuideBySlug } from '@/data/guides';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_GUIDE_ARTICLES.map(g => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return {};
  return calcPageMetadata(guide.metaTitle, guide.metaDescription, `/guides/${guide.slug}`);
}

export default function GuideArticlePage({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    author: {
      '@type': 'Organization',
      name: 'CalcBucket STEM Editorial',
      url: 'https://calcbucket.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'CalcBucket',
      url: 'https://calcbucket.com',
    },
    mainEntityOfPage: `https://calcbucket.com/guides/${guide.slug}`,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://calcbucket.com/guides' },
      { '@type': 'ListItem', position: 3, name: guide.title },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <div className="bg-primary-container py-9">
        <div className="max-w-4xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70 flex-wrap">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/guides" className="hover:text-white">
                  Guides
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">
                {guide.category}
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 text-xs font-mono text-secondary-fixed mb-2">
            <span>{guide.category}</span>
            <span>•</span>
            <span>{guide.readTime}</span>
            <span>•</span>
            <span>Updated {guide.updatedAt}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            {guide.title}
          </h1>
          <p className="text-on-primary-container/85 text-sm md:text-base leading-relaxed max-w-3xl">
            {guide.summary}
          </p>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Top Contextual CTA Card */}
        <div className="bg-brand-50/70 border border-secondary/30 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary">
              <Calculator className="w-4 h-4" />
              Interactive Companion Tool
            </div>
            <p className="text-sm text-on-surface/80">{guide.targetCalculator.description}</p>
          </div>
          <Link
            href={guide.targetCalculator.href}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-container text-white text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            {guide.targetCalculator.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Sections */}
        {guide.sections.map((section, idx) => (
          <React.Fragment key={section.heading}>
          <section
            className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card space-y-4"
          >
            <h2 className="font-headline text-xl font-bold text-primary">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-sm sm:text-base text-on-surface/80 leading-relaxed">
                {p}
              </p>
            ))}

            {section.formulaLatex && (
              <div className="bg-surface-container-low border border-outline-variant/60 rounded-xl p-4 overflow-x-auto">
                <KaTeXBlock math={section.formulaLatex} displayMode />
              </div>
            )}

            {section.bullets && (
              <ul className="list-disc list-inside space-y-2 text-sm text-on-surface/80">
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}

            {section.practiceProblems && (
              <div className="space-y-3 pt-2">
                {section.practiceProblems.map((prob, i) => (
                  <div
                    key={i}
                    className="border border-outline-variant/70 rounded-xl p-4 bg-surface-container-lowest space-y-1.5"
                  >
                    <h3 className="font-semibold text-sm text-primary">{prob.question}</h3>
                    <p className="text-xs sm:text-sm text-on-surface/75">{prob.solutionSteps}</p>
                    <div className="text-xs sm:text-sm font-mono font-bold text-secondary">
                      {prob.answer}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
          {idx === 0 && <AdSlot variant="in-article" />}
          </React.Fragment>
        ))}

        <RecommendedStudyGear />

        {/* FAQs */}
        <section>
          <h2 className="font-headline text-xl font-bold text-on-surface mb-4">
            Frequently Asked Questions
          </h2>
          <dl className="space-y-3">
            {guide.faqs.map(f => (
              <div key={f.q} className="border border-outline-variant rounded-xl p-5 bg-white shadow-card">
                <dt className="font-semibold text-on-surface mb-1">{f.q}</dt>
                <dd className="text-sm text-on-surface/70 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related Calculators */}
        <section className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-headline text-lg font-bold text-on-surface">
              Related Calculators
            </h2>
            <Link href="/guides" className="text-xs font-semibold text-secondary hover:underline">
              Browse All STEM Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.relatedCalculators.map(rc => (
              <Link
                key={rc.href}
                href={rc.href}
                className="px-4 py-3 rounded-xl bg-white border border-outline-variant text-sm font-medium text-primary hover:bg-surface-container-low hover:border-secondary transition-colors"
              >
                {rc.label} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
