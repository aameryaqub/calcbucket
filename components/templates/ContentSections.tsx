import Link from 'next/link';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import type { CalculatorContent, WorkedExample, FAQ } from '@/content/tier1';

interface ContentSectionsProps {
  workedExamples?: WorkedExample[];
  faqs?: FAQ[];
  relatedSlugs?: string[];
  theoryContent?: string;
  theoryTitle?: string;
}

export function WorkedExamplesSection({ examples }: { examples: WorkedExample[] }) {
  if (!examples || examples.length === 0) return null;
  return (
    <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-xl font-bold text-on-surface">Worked Examples</h2>
      <div className="space-y-3">
        {examples.map((ex, i) => (
          <div key={i} className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
            <h3 className="font-semibold text-on-surface mb-2">{ex.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div>
                <span className="font-semibold text-on-surface/60">Problem:</span>
                <p className="font-mono text-on-surface mt-1">{ex.problem}</p>
              </div>
              <div>
                <span className="font-semibold text-on-surface/60">Answer:</span>
                <p className="font-mono text-secondary mt-1">{ex.answer}</p>
              </div>
              <div>
                <span className="font-semibold text-on-surface/60">Explanation:</span>
                <p className="text-on-surface/70 mt-1">{ex.explanation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FAQsSection({ faqs }: { faqs: FAQ[] }) {
  if (!faqs || faqs.length === 0) return null;
  return (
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
  );
}

export function RelatedCalculatorsSection({ slugs }: { slugs: string[] }) {
  if (!slugs || slugs.length === 0) return null;
  const labels: Record<string, string> = {
    '/': 'Scientific Calculator',
    '/graphing': '2D Graphing Calculator',
    '/fractions': 'Fraction Calculator',
    '/matrix': 'Matrix Calculator',
    '/statistics': 'Statistics Calculator',
    '/programmer': 'Programmer Calculator',
    '/algebra/equation-solver': 'Equation Solver',
    '/quadratic': 'Quadratic Formula',
    '/complex-calculator': 'Complex Numbers',
    '/derivatives': 'Derivative Calculator',
    '/integrals': 'Integral Calculator',
    '/trigonometry': 'Trigonometry',
    '/logarithm': 'Logarithm Calculator',
    '/exponents': 'Exponent Calculator',
    '/probability': 'Probability Calculator',
    '/mean-median-mode': 'Mean/Median/Mode',
    '/standard-deviation': 'Standard Deviation',
    '/scientific-notation': 'Scientific Notation',
    '/percentage': 'Percentage Calculator',
    '/ratio-calculator': 'Ratio Calculator',
    '/unit-converter': 'Unit Converter',
    '/converters/length': 'Length Converter',
    '/converters/area': 'Area Converter',
    '/converters/volume': 'Volume Converter',
    '/converters/mass': 'Mass Converter',
    '/converters/temperature': 'Temperature Converter',
    '/converters/speed': 'Speed Converter',
    '/physics/ohms-law': "Ohm's Law",
    '/physics/acceleration': 'Acceleration (SUVAT)',
    '/physics/force': 'Force (F=ma)',
    '/physics/energy': 'Energy & Work',
    '/physics/density': 'Density',
    '/physics/pressure': 'Pressure',
    '/chemistry/molarity': 'Molarity',
    '/chemistry/ideal-gas-law': 'Ideal Gas Law',
    '/formulas': 'Formulas Library',
    '/tutorials': 'Tutorials',
    '/about': 'About',
    '/contact': 'Contact',
    '/privacy': 'Privacy Policy',
    '/terms': 'Terms of Service',
    '/accessibility': 'Accessibility',
  };
  return (
    <section>
      <h2 className="font-headline text-lg font-bold text-on-surface mb-3">Related Calculators</h2>
      <div className="flex gap-3 flex-wrap">
        {slugs.map((href) => (
          <Link key={href} href={href} className="px-4 py-2 rounded-xl bg-white border border-outline-variant text-sm font-medium hover:bg-surface-container-low hover:border-secondary transition-colors">
            {labels[href] || href}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function TheorySection({ title, content }: { title: string; content: string }) {
  if (!content) return null;
  return (
    <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
      <h2 className="font-headline text-xl font-bold text-on-surface mb-4">{title}</h2>
      <div className="prose prose-slate max-w-none text-on-surface/80">
        <p>{content}</p>
      </div>
    </section>
  );
}