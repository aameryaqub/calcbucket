import type { Metadata } from 'next';
import Link from 'next/link';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { ALL_GUIDE_ARTICLES } from '@/data/guides';
import GuidesDirectoryClient from '@/components/guides/GuidesDirectoryClient';

export const metadata: Metadata = calcPageMetadata(
  'STEM Study Guides & Calculator Tutorials',
  'Step-by-step STEM tutorials covering the quadratic discriminant, Ohm’s Law practice problems, DEG vs. RAD modes, and arbitrary-precision math.',
  '/guides'
);

export default function GuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'CalcBucket STEM Study Guides',
            description: 'Step-by-step STEM tutorials and worked practice problems.',
            url: 'https://calcbucket.com/guides',
            hasPart: ALL_GUIDE_ARTICLES.map(g => ({
              '@type': 'Article',
              headline: g.title,
              url: `https://calcbucket.com/guides/${g.slug}`,
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
              { '@type': 'ListItem', position: 2, name: 'Guides' },
            ],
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
                Guides
              </li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            STEM Study Guides &amp; Tutorials
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            In-depth mathematical derivations, solved practice problems, and calculator guides built to pair directly with CalcBucket solvers.
          </p>
        </div>
      </div>

      <GuidesDirectoryClient guides={ALL_GUIDE_ARTICLES} />
    </>
  );
}
