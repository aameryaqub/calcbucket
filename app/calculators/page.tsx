import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import CalculatorsDirectoryClient from '@/components/calculators/CalculatorsDirectoryClient';

export const metadata: Metadata = {
  title: 'All Calculators — STEM Tool Directory',
  description: 'Browse 46+ free STEM calculators: algebra, calculus, statistics, physics, unit converters, and more. Built for US university students and professionals.',
  alternates: { canonical: 'https://calcbucket.com/calculators' },
};

export default function CalculatorsDirectoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'CalcBucket Calculator Directory',
            description: '46+ free STEM calculators for university students and professionals.',
            url: 'https://calcbucket.com/calculators',
            hasPart: ALL_CALCULATORS.slice(0, 10).map(c => ({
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
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">
                All Calculators
              </li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            All Calculators
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            {ALL_CALCULATORS.length} specialized STEM tools covering algebra, calculus, physics, statistics, and unit conversion.
          </p>
        </div>
      </div>

      <CalculatorsDirectoryClient calculators={ALL_CALCULATORS} />
    </>
  );
}
