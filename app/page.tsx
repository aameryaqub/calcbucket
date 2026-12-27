import type { Metadata } from 'next';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { getCalculatorContent } from '@/content';
import ScientificCalculatorWorkbench from '@/components/calculator/ScientificCalculatorWorkbench';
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
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: 'https://calcbucket.com',
          description: 'Free scientific calculator with step-by-step solutions for US university students.',
        }) }}
      />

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
        {content?.workedExamples && content.workedExamples.length > 0 && (
          <WorkedExamplesSection examples={content.workedExamples} />
        )}
        {content?.faqs && content.faqs.length > 0 && (
          <FAQsSection faqs={content.faqs} />
        )}
        {content?.relatedSlugs && content.relatedSlugs.length > 0 && (
          <RelatedCalculatorsSection slugs={content.relatedSlugs} />
        )}
      </div>
    </>
  );
}
