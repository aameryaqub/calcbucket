const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Logarithm Calculator - log, ln, log base n',
  description: 'Calculate natural log (ln), log base 10, and log with any custom base with step-by-step solutions. Free for US math students.',
  alternates: { canonical: 'https://calcbucket.com/logarithm' },
};

export default function LogPage() {
  return (
    <CalcPageShell
      title="Logarithm Calculator"
      h1="Logarithm Calculator"
      intro="Compute log base 10, natural log (ln), or logarithm with any custom base with full step-by-step derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Logarithm' }]}
      formulaBar={<KaTeXBlock latex="\\log_b(x) = \\frac{\\ln x}{\\ln b}  |  \\ln(x) = \\log_e(x)  |  \\log(x) = \\log_{10}(x)" displayMode />}
      calculator={<AdvancedMathSolver mode="log" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Logarithm Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Product Rule</h3>
              <p className="text-on-surface/70 font-mono">log_b(xy) = log_b(x) + log_b(y)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Quotient Rule</h3>
              <p className="text-on-surface/70 font-mono">log_b(x/y) = log_b(x) - log_b(y)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Power Rule</h3>
              <p className="text-on-surface/70 font-mono">log_b(x^n) = n * log_b(x)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Change of Base</h3>
              <p className="text-on-surface/70 font-mono">log_b(x) = ln(x)/ln(b)</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Change of Base</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Calculate log_2(32) using natural logs.</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>log_2(32) = ln(32) / ln(2)</li>
              <li>ln(32) = ln(2^5) = 5 * ln(2)</li>
              <li>(5 * ln(2)) / ln(2) = 5</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: log_2(32) = 5</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is the natural log?', a: 'ln(x) is the logarithm base e ≈ 2.71828. Leave the base field blank to compute ln.' },
        { q: 'Why is log(0) undefined?', a: 'No real power of any base equals 0, so log(0) is undefined.' },
        { q: 'What is the difference between log and ln?', a: 'log(x) typically means base 10. ln(x) means base e (natural log). log_e(x) = ln(x).' },
        { q: 'Can logarithms be negative?', a: 'Yes. log_b(x) is negative when 0 < x < 1 (for b > 1). For example, log_10(0.01) = -2.' },
        { q: 'How do I solve log_b(x) = y?', a: 'Rewrite as exponential form: x = b^y. For example, log_2(x) = 3 → x = 2^3 = 8.' },
      ]}
      related={[
        { href: '/exponents', label: 'Exponent Calculator' },
        { href: '/trigonometry', label: 'Trigonometry Calculator' },
        { href: '/scientific-notation', label: 'Scientific Notation' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'ieee-754-floating-point-vs-arbitrary-precision',
        'significant-figures-rounding-rules',
      ]}
      jsonLd={{ name: 'Logarithm Calculator', description: 'Natural log, log base 10, and custom base with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\logarithm\\page.tsx', content);
console.log('Updated: logarithm/page.tsx');