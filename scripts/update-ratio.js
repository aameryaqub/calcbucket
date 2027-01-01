const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Ratio & Proportion Calculator - Simplify & Solve',
  description: 'Simplify ratios and solve proportion problems (A:B = C:x) with step-by-step solutions. Free for US math and science students.',
  alternates: { canonical: 'https://calcbucket.com/ratio-calculator' },
};

export default function RatioPage() {
  return (
    <CalcPageShell
      title="Ratio & Proportion Calculator"
      h1="Ratio & Proportion Calculator"
      intro="Simplify a ratio A:B to lowest terms, or find the missing value in a proportion A:B = C:x with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Ratio Calculator' }]}
      formulaBar={<KaTeXBlock latex="A:B = C:x \\rightarrow x = B \\times C / A  |  \\text{Simplify: divide by GCD}" displayMode />}
      calculator={<FractionCalcSolver mode="ratio" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Ratios & Proportions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Simplifying Ratios</h3>
              <p className="text-on-surface/70 font-mono">A:B → divide both by GCD(A,B)</p>
              <p className="text-xs text-on-surface/60 mt-1">12:8 → 3:2 (GCD=4)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Solving Proportions</h3>
              <p className="text-on-surface/70 font-mono">A/B = C/x → x = B*C/A</p>
              <p className="text-xs text-on-surface/60 mt-1">Cross-multiply</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Recipe Scaling</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Recipe uses 3 cups flour for 2 cups sugar. How much sugar for 9 cups flour?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Ratio: 3 flour : 2 sugar = 9 flour : x sugar</li>
              <li>3/2 = 9/x</li>
              <li>Cross-multiply: 3x = 18</li>
              <li>x = 6 cups sugar</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 6 cups sugar</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is a proportion?', a: 'A proportion states that two ratios are equal: A/B = C/x. If A, B, C are known, x = B*C/A.' },
        { q: 'How are ratios simplified?', a: 'Divide both terms by their GCD. For example, 12:8 simplifies to 3:2.' },
        { q: 'What if the proportion has no solution?', a: 'If A=0 and C≠0, there is no solution (0/B = C/x → 0 = C/x, impossible for C≠0).' },
        { q: 'Can ratios have decimals?', a: 'Yes. Multiply both terms by 10, 100, etc. to clear decimals, then simplify. 1.5:2 = 15:20 = 3:4.' },
        { q: 'What is the difference between ratio and fraction?', a: 'A fraction represents part of a whole (3/4). A ratio compares two quantities (3:4). Both can be simplified the same way.' },
      ]}
      related={[
        { href: '/fractions', label: 'Fraction Calculator' },
        { href: '/percentage', label: 'Percentage Calculator' },
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Ratio & Proportion Calculator', description: 'Simplify ratios and solve proportions A:B=C:x with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\ratio-calculator\\page.tsx', content);
console.log('Updated: ratio-calculator/page.tsx');