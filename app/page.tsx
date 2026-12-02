import type { Metadata } from 'next';
import ScientificCalculatorWorkbench from '@/components/calculator/ScientificCalculatorWorkbench';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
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

const FEATURES = [
  { title: 'Trigonometry', desc: 'sin, cos, tan in DEG or RAD with exact values', latex: '\\sin(45°) = \\tfrac{\\sqrt{2}}{2}' },
  { title: 'Logarithms', desc: 'Natural log, log base 10, and arbitrary base', latex: '\\ln(e^3) = 3' },
  { title: 'Exponents & Roots', desc: 'Power, square root, nth root', latex: '\\sqrt[n]{x} = x^{1/n}' },
  { title: 'Scientific Notation', desc: 'Display and input in standard form', latex: '6.022 \\times 10^{23}' },
];

const FAQS = [
  { q: 'How do I switch between degrees and radians?', a: 'Click the DEG/RAD toggle in the top navigation bar or press D on your keyboard.' },
  { q: 'Does CalcBucket store my calculations?', a: 'All history is stored locally in your browser session only. No data is ever sent to a server.' },
  { q: 'Can I use the calculator with a keyboard?', a: 'Yes. Numbers, operators, Enter (=), Backspace, and Escape (clear) all work. Typing in search or input fields will not trigger calculator shortcuts.' },
  { q: 'What is the precision of results?', a: 'CalcBucket uses 32-digit arbitrary precision arithmetic (Decimal.js) to avoid floating-point rounding errors common in native JavaScript.' },
];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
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
        })}}
      />

      {/* Hero + Calculator */}
      <section className="bg-primary-container py-8 md:py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-6 text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
              Free Scientific Calculator
            </h1>
            <p className="text-on-primary-container text-sm md:text-base max-w-xl mx-auto">
              Accurate results with step-by-step explanations — trusted by US university students, professors, and STEM professionals.
            </p>
          </div>
          <ScientificCalculatorWorkbench />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-headline text-2xl font-bold text-on-surface mb-6 text-center">What You Can Calculate</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ title, desc, latex }) => (
            <div key={title} className="bg-white border border-outline-variant rounded-xl p-5 shadow-card flex flex-col gap-3">
              <h3 className="font-headline font-semibold text-on-surface">{title}</h3>
              <p className="text-sm text-on-surface/70 flex-1">{desc}</p>
              <div className="bg-surface-container-low rounded-lg px-3 py-2 overflow-x-auto">
                <KaTeXBlock latex={latex} displayMode={false} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* More Tools */}
      <section className="bg-surface-container-low py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-headline text-2xl font-bold text-on-surface mb-2 text-center">More STEM Calculators</h2>
          <p className="text-sm text-on-surface/70 text-center mb-8">43 specialized tools covering algebra, calculus, physics, statistics, and unit conversion.</p>
          <div className="text-center">
            <a
              href="/calculators"
              className="inline-flex items-center gap-2 bg-secondary text-on-secondary font-semibold px-6 py-3 rounded-xl hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
            >
              Browse All Calculators →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="font-headline text-2xl font-bold text-on-surface mb-6">Frequently Asked Questions</h2>
        <dl className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <div key={q} className="border border-outline-variant rounded-xl p-5 bg-white shadow-card">
              <dt className="font-semibold text-on-surface mb-1">{q}</dt>
              <dd className="text-sm text-on-surface/70 leading-relaxed">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
