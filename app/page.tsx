import type { Metadata } from 'next';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { getCalculatorContent } from '@/content';
import ScientificCalculatorWorkbench from '@/components/calculator/ScientificCalculatorWorkbench';
import AeoQuickSummary from '@/components/templates/AeoQuickSummary';
import RelatedGuidesSection from '@/components/templates/RelatedGuidesSection';
import AdSlot from '@/components/monetization/AdSlot';
import RecommendedStudyGear from '@/components/monetization/RecommendedStudyGear';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import { WorkedExamplesSection, FAQsSection, RelatedCalculatorsSection } from '@/components/templates/ContentSections';
import type { CalculatorContent } from '@/content/tier1';

const content = getCalculatorContent('/') as CalculatorContent | undefined;

export const metadata: Metadata = content
  ? calcPageMetadata(content.metaTitle, content.metaDescription, '/')
  : {
      title: 'Free Scientific Calculator Online — CalcBucket',
      description: 'Free scientific calculator with trigonometry, logarithms, exponents, and step-by-step solutions. Used by US university students and STEM professionals.',
      alternates: { canonical: 'https://calcbucket.com' },
      openGraph: {
        title: 'Free Scientific Calculator Online — CalcBucket',
        description: 'Accurate scientific calculator with step-by-step solutions. Trusted by US students and professors.',
        url: 'https://calcbucket.com',
        type: 'website',
      },
    };

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'CalcBucket Scientific Calculator',
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: 'https://calcbucket.com',
          description: 'Free scientific calculator with step-by-step solutions for US university students.',
        }) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
          ],
        }) }}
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
          }) }}
        />
      )}

      <section className="bg-primary-container py-6 sm:py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1.5">
            Free Scientific Calculator Online
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Arbitrary-precision scientific calculator with Casio fx-991ES PLUS &amp; modern skins, step-by-step LaTeX derivations, and zero layout shift.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        <ScientificCalculatorWorkbench />
        <AdSlot variant="in-article" />
        <AeoQuickSummary
          title="Scientific Calculator"
          data={{
            definition:
              'A scientific calculator evaluates trigonometric, logarithmic, exponential, and algebraic expressions using strict PEMDAS precedence and 32-digit Decimal.js arithmetic, eliminating binary floating-point rounding errors while displaying exact radical forms and step-by-step derivations.',
            formulaLatex: '\\sin(\\theta),\\ \\cos(\\theta),\\ \\ln(x),\\ \\log_{10}(x),\\ \\sqrt{x},\\ x^y',
            formulaText: 'PEMDAS: Parentheses -> Exponents -> Multiply/Divide -> Add/Subtract',
            steps: [
              'Choose DEG or RAD angle mode and select Modern or Casio fx-991ES PLUS skin.',
              'Enter your expression via keyboard or keypad and press = to compute.',
              'Inspect the exact value, radical form, and optional AI tutoring explanation.',
            ],
          }}
        />
        {content?.workedExamples && content.workedExamples.length > 0 && (
          <WorkedExamplesSection examples={content.workedExamples} />
        )}
        <RecommendedStudyGear />
        {content?.faqs && content.faqs.length > 0 && (
          <FAQsSection faqs={content.faqs} />
        )}
        {content?.relatedSlugs && content.relatedSlugs.length > 0 && (
          <RelatedCalculatorsSection slugs={content.relatedSlugs} />
        )}
        <RelatedGuidesSection
          slugs={[
            'quadratic-formula-discriminant-guide',
            'ohms-law-power-wheel-explained',
            'complex-numbers-polar-rectangular-form',
            'matrix-determinant-inverse-step-by-step',
            'kinematics-equations-physics-cheat-sheet',
            'significant-figures-rounding-rules',
          ]}
        />
      </div>
    </>
  );
}
