import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_CALCULATORS } from '@/config/calculators.config';

export const metadata: Metadata = {
  title: 'All Calculators — STEM Tool Directory',
  description: 'Browse 43 free STEM calculators: algebra, calculus, statistics, physics, unit converters, and more. Built for US university students and professionals.',
  alternates: { canonical: 'https://calcbucket.com/calculators' },
};

const CATEGORIES = ['All', 'Algebra', 'Calculus', 'Statistics', 'Physics', 'Converters', 'Programming'];

export default function CalculatorsDirectoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'CalcBucket Calculator Directory',
          description: '43 free STEM calculators for university students and professionals.',
          url: 'https://calcbucket.com/calculators',
          hasPart: ALL_CALCULATORS.slice(0, 10).map(c => ({
            '@type': 'SoftwareApplication',
            name: c.name,
            url: `https://calcbucket.com${c.slug}`,
          })),
        })}}
      />

      <div className="bg-primary-container py-10">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">All Calculators</li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">All Calculators</h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            43 specialized STEM tools covering algebra, calculus, physics, statistics, and unit conversion.
          </p>
        </div>
      </div>

      {/* Category filter — static (progressive enhancement via URL hash would be client) */}
      <div className="sticky top-14 bg-white border-b border-outline-variant z-10">
        <div className="max-w-6xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto scrollbar-none">
          {CATEGORIES.map(cat => (
            <a
              key={cat}
              href={`#${cat.toLowerCase()}`}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border border-outline-variant hover:bg-surface-container-low transition-colors"
            >
              {cat}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {ALL_CALCULATORS.map((calc) => (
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
                  {calc.badge ?? `Arch. ${calc.archetype}`}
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
