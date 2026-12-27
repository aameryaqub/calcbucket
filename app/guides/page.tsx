import type { Metadata } from 'next';
import Link from 'next/link';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'STEM Study Guides & Formula References',
  'Step-by-step STEM study guides, formula cheat sheets, CODATA 2022 constants, and worked math examples for algebra, calculus, physics, and CS.',
  '/guides'
);

const GUIDE_CARDS = [
  {
    title: 'Quadratic Formula & Discriminant Guide',
    href: '/calculators/quadratic-formula',
    tag: 'Algebra',
    summary: 'Master ax² + bx + c = 0, discriminant root classification, complex conjugate pairs, and vertex form.',
  },
  {
    title: "Ohm's Law & DC Circuit Power Guide",
    href: '/calculators/ohms-law',
    tag: 'Physics',
    summary: 'Learn how Voltage (V), Current (I), Resistance (R), and Joule Power (P) relate across series and parallel loads.',
  },
  {
    title: 'STEM Formula Reference Library',
    href: '/formulas',
    tag: 'Reference',
    summary: 'Curated LaTeX equations across algebra, trigonometry, calculus, mechanics, and thermodynamics.',
  },
  {
    title: 'CODATA 2022 Physical Constants',
    href: '/constants',
    tag: 'Physics / Chem',
    summary: 'Searchable table of exact SI constants (c, h, e, kB, NA, R, G) with one-click copy.',
  },
  {
    title: 'Calculus & Analysis Hub',
    href: '/calculus',
    tag: 'Calculus',
    summary: 'Differentiation rules, definite/indefinite integration, and 2D function plotting guides.',
  },
  {
    title: 'STEM Learning Tutorials',
    href: '/tutorials',
    tag: 'Tutorials',
    summary: 'Structured walkthroughs for scientific notation, logarithms, statistics, and programmer bitwise math.',
  },
];

export default function GuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
              { '@type': 'ListItem', position: 2, name: 'STEM Guides' },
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
                STEM Guides
              </li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            STEM Study Guides &amp; Formula References
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Concise formula derivations, worked examples, and interactive calculator companions for university STEM coursework.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GUIDE_CARDS.map(card => (
            <Link
              key={card.href}
              href={card.href}
              className="group bg-white border border-outline-variant rounded-xl p-5 shadow-card hover:shadow-elevated hover:border-secondary transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="font-headline font-semibold text-base text-on-surface group-hover:text-secondary transition-colors">
                    {card.title}
                  </h2>
                  <span className="flex-shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-50 text-brand-500">
                    {card.tag}
                  </span>
                </div>
                <p className="text-xs text-on-surface/70 leading-relaxed mb-4">{card.summary}</p>
              </div>
              <div className="text-xs font-medium text-secondary group-hover:underline">
                Open Guide →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
