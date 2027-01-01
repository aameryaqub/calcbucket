const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Scientific Notation Calculator - Convert & Compute',
  description: 'Convert numbers to and from scientific notation (a × 10^n) with step-by-step solutions. Free for US physics and chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/scientific-notation' },
};

export default function ScientificNotationPage() {
  return (
    <CalcPageShell
      title="Scientific Notation Calculator"
      h1="Scientific Notation Calculator"
      intro="Convert any number to standard scientific notation (coefficient × 10^exponent) with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Scientific Notation' }]}
      formulaBar={<KaTeXBlock latex="N = a \\\\times 10^n, \\\\quad 1 \\\\le |a| < 10" displayMode />}
      calculator={<AdvancedMathSolver mode="notation" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Scientific Notation Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Standard Form</h3>
              <p className="text-on-surface/70 font-mono">a × 10^n (1 ≤ |a| < 10)</p>
              <p className="text-xs text-on-surface/60 mt-1">One non-zero digit left of decimal</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Large Numbers</h3>
              <p className="text-on-surface/70 font-mono">Move decimal left → positive n</p>
              <p className="text-xs text-on-surface/60 mt-1">6,020,000 = 6.02 × 10^6</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Small Numbers</h3>
              <p className="text-on-surface/70 font-mono">Move decimal right → negative n</p>
              <p className="text-xs text-on-surface/60 mt-1">0.00045 = 4.5 × 10^{-4}</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Avogadro's Number</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Express 602,214,076,000,000,000,000,000 in scientific notation.</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Count decimal places from right: 23 places</li>
              <li>Coefficient: 6.02214076</li>
              <li>Exponent: 23 (positive for large number)</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 6.02214076 × 10^23</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is scientific notation?', a: 'A way to express very large or small numbers as a × 10^n, where 1 ≤ |a| < 10.' },
        { q: 'How do I enter Avogadro\\'s number?', a: 'Enter 602200000000000000000000, and the calculator converts it to 6.022 × 10^23.' },
        { q: 'What is engineering notation?', a: 'Similar to scientific notation but exponent is a multiple of 3 (e.g., 1.5 × 10^3, 1.5 × 10^6). Matches SI prefixes (k, M, G).' },
        { q: 'How do I multiply numbers in scientific notation?', a: 'Multiply coefficients, add exponents: (a×10^m) × (b×10^n) = (a×b) × 10^{{{{m+n}}}}.' },
        { q: 'Can the coefficient be negative?', a: 'Yes. For negative numbers, the coefficient is negative: -6.02 × 10^23.' },
      ]}
      related={[
        { href: '/exponents', label: 'Exponent Calculator' },
        { href: '/physics/ohms-law', label: "Ohm's Law Calculator" },
        { href: '/logarithm', label: 'Logarithm Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'ieee-754-floating-point-vs-arbitrary-precision',
        'significant-figures-rounding-rules',
      ]}
      jsonLd={{ name: 'Scientific Notation Calculator', description: 'Convert to/from scientific notation with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\scientific-notation\\page.tsx', scientificNotationContent);
console.log('Rewrote scientific-notation page');