import type { Metadata } from 'next';
import Link from 'next/link';
import QuadraticSolver from '@/components/calculators/QuadraticSolver';
import AeoQuickSummary from '@/components/templates/AeoQuickSummary';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { getCalculatorContent } from '@/content';
import { WorkedExamplesSection, FAQsSection, RelatedCalculatorsSection } from '@/components/templates/ContentSections';
import type { CalculatorContent } from '@/content/tier1';

const content = getCalculatorContent('/quadratic') as CalculatorContent | undefined;

export const metadata: Metadata = content
  ? calcPageMetadata(content.metaTitle, content.metaDescription, '/quadratic')
  : {
      title: 'Quadratic Formula Calculator & Parabola Analyzer',
      description: 'Solve ax² + bx + c = 0 with step-by-step solutions. Find real and complex roots, discriminant, vertex, and parabola properties.',
      alternates: { canonical: 'https://calcbucket.com/quadratic' },
      openGraph: {
        title: 'Quadratic Formula Calculator — CalcBucket',
        description: 'Step-by-step quadratic formula solver with discriminant analysis and vertex calculation.',
        url: 'https://calcbucket.com/quadratic',
      },
    };

export default function QuadraticPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Quadratic Formula Calculator',
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: 'https://calcbucket.com/quadratic',
          description: 'Step-by-step quadratic equation solver with discriminant analysis and vertex coordinates.',
        })}}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
            { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://calcbucket.com/calculators' },
            { '@type': 'ListItem', position: 3, name: 'Quadratic Formula' },
          ],
        })}}
      />
      {content?.faqs && content.faqs.length > 0 && (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: content.faqs.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          })}}
        />
      )}

      <div className="bg-primary-container py-8">
        <div className="max-w-5xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/calculators" className="hover:text-white">Calculators</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">Quadratic Formula</li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            Quadratic Formula Calculator
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Find real and complex roots of ax² + bx + c = 0 with full step-by-step derivation, discriminant analysis, and vertex coordinates.
          </p>
        </div>
      </div>

      {/* Formula display */}
      <div className="bg-white border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 py-4 overflow-x-auto">
          <KaTeXBlock latex="x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\quad a \\neq 0" displayMode />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Calculator */}
        <QuadraticSolver />

        <AeoQuickSummary
          title="Quadratic Formula"
          data={{
            definition:
              'The quadratic formula solves any second-degree polynomial equation ax² + bx + c = 0 (with a ≠ 0) for its exact real or complex conjugate roots, while the discriminant Δ = b² − 4ac classifies root count and parabola vertex coordinates.',
            formulaLatex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\quad \\Delta = b^2 - 4ac',
            formulaText: 'x = (-b ± sqrt(b^2 - 4ac)) / (2a)',
            steps: [
              'Enter real coefficients a (non-zero), b, and c from ax² + bx + c = 0.',
              'Compute the discriminant Δ = b² − 4ac to determine real vs. complex roots.',
              'Read exact radical/decimal roots, vertex (h, k), and step-by-step derivation.',
            ],
          }}
        />

        {/* Theory */}
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
          <h2 className="font-headline text-xl font-bold text-on-surface mb-4">Discriminant Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {[
              { cond: 'b² − 4ac > 0', title: 'Two Real Roots', note: 'Parabola crosses x-axis twice', color: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
              { cond: 'b² − 4ac = 0', title: 'One Repeated Root', note: 'Parabola touches x-axis at vertex', color: 'bg-brand-50 border-brand-100 text-brand-800' },
              { cond: 'b² − 4ac < 0', title: 'Two Complex Roots', note: 'No real x-intercepts; roots are a ± bi', color: 'bg-error-container border-error/20 text-on-error-container' },
            ].map(({ cond, title, note, color }) => (
              <div key={cond} className={`border rounded-xl p-4 ${color}`}>
                <div className="font-mono text-xs mb-1">{cond}</div>
                <div className="font-semibold mb-1">{title}</div>
                <div className="text-xs opacity-80">{note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        {content && <FAQsSection faqs={content.faqs} />}

        {/* Related */}
        {content && <RelatedCalculatorsSection slugs={content.relatedSlugs} />}
      </div>
    </>
  );
}
