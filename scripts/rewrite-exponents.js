const fs = require('fs');

const exponentsContent = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Exponent & Power Calculator - b^n, nth Roots',
  description: 'Calculate any base raised to any power, including fractional and negative exponents with step-by-step solutions. Free for US STEM students.',
  alternates: { canonical: 'https://calcbucket.com/exponents' },
};

export default function ExponentsPage() {
  return (
    <CalcPageShell
      title="Exponent & Power Calculator"
      h1="Exponent & Power Calculator"
      intro="Compute b^n for any real base and exponent, including fractional powers and roots with full step-by-step derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Exponents' }]}
      formulaBar={<KaTeXBlock latex="b^n,  b^{{{{1/n}}}} = \\\\sqrt[n]{{{{b}}}},  b^{{{{-n}}}} = 1/b^n,  (b^m)^n = b^{{{{mn}}}}" displayMode />}
      calculator={<AdvancedMathSolver mode="exp" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Exponent Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Product Rule</h3>
              <p className="text-on-surface/70 font-mono">b^m * b^n = b^{{{{m+n}}}}</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Quotient Rule</h3>
              <p className="text-on-surface/70 font-mono">b^m / b^n = b^{{{{m-n}}}}</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Power Rule</h3>
              <p className="text-on-surface/70 font-mono">(b^m)^n = b^{{{{mn}}}}</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Negative &amp; Fractional</h3>
              <p className="text-on-surface/70 font-mono">b^{{{{-n}}}}=1/b^n,  b^{{{{1/n}}}}=\\\\sqrt[n]{{{{b}}}}</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Fractional Exponent</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Evaluate 16^{{{{3/4}}}}. </p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Interpret as (16^{{{{1/4}}}})^3 = (\\\\sqrt[4]{16})^3</li>
              <li>Fourth root of 16 = 2 (since 2^4 = 16)</li>
              <li>2^3 = 8</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 16^{{{{3/4}}}} = 8</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is a negative exponent?', a: 'b^{-n} = 1/b^n. For example, 2^{-3} = 1/8 = 0.125.' },
        { q: 'How do I compute a square root?', a: 'Enter 0.5 as the exponent, e.g. base=9, exponent=0.5 gives 3.' },
        { q: 'What is a fractional exponent?', a: 'b^{{{{m/n}}}} = (\\\\sqrt[n]{b})^m = \\\\sqrt[n]{b^m}. The denominator is the root, numerator is the power.' },
        { q: 'What is 0^0?', a: '0^0 is an indeterminate form. In many contexts it\\'s defined as 1, but the calculator may return an error.' },
        { q: 'Can the base be negative?', a: 'Yes, but fractional exponents with even denominators (like 1/2) of negative bases produce complex results.' },
      ]}
      related={[
        { href: '/logarithm', label: 'Logarithm Calculator' },
        { href: '/scientific-notation', label: 'Scientific Notation' },
        { href: '/exponents', label: 'Exponent Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'ieee-754-floating-point-vs-arbitrary-precision',
      ]}
      jsonLd={{ name: 'Exponent & Power Calculator', description: 'Powers, roots, fractional and negative exponents with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\exponents\\page.tsx', exponentsContent);
console.log('Rewrote exponents page');