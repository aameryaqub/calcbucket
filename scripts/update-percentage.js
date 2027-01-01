const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Percentage Calculator - % of, % Change, X is What % of Y',
  description: 'Calculate percentages: X% of Y, percentage change, and what percent X is of Y with step-by-step solutions. Free for US students.',
  alternates: { canonical: 'https://calcbucket.com/percentage' },
};

export default function PercentagePage() {
  return (
    <CalcPageShell
      title="Percentage Calculator"
      h1="Percentage Calculator"
      intro="Three percentage modes: find X% of Y, calculate percentage change, or determine what percent one number is of another."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Percentage' }]}
      formulaBar={<KaTeXBlock latex="X\\% \\text{ of } Y = X/100 \\times Y  |  \\%\\text{ change} = \\frac{\\text{new}-\\text{old}}{|\\text{old}|} \\times 100  |  X \\text{ is } \\frac{X}{Y} \\times 100\\% \\text{ of } Y" displayMode />}
      calculator={<FractionCalcSolver mode="percentage" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Percentage Calculations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">X% of Y</h3>
              <p className="text-on-surface/70 font-mono">(X/100) * Y</p>
              <p className="text-xs text-on-surface/60 mt-1">Find part from whole</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">% Change</h3>
              <p className="text-on-surface/70 font-mono">(new - old) / |old| * 100</p>
              <p className="text-xs text-on-surface/60 mt-1">Increase or decrease</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">X is what % of Y</h3>
              <p className="text-on-surface/70 font-mono">(X / Y) * 100</p>
              <p className="text-xs text-on-surface/60 mt-1">Find percentage</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: % Change</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Stock price increased from $50 to $65. What is the percentage increase?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Old = 50, New = 65</li>
              <li>Change = 65 - 50 = 15</li>
              <li>% Change = (15 / 50) * 100 = 30%</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 30% increase</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'How is percentage change calculated?', a: '% change = ((new - old) / |old|) * 100. A positive result is an increase; negative is a decrease.' },
        { q: 'What does "X is what % of Y" mean?', a: 'It finds the ratio (X/Y)*100. For example, 15 is 75% of 20.' },
        { q: 'How do I find the original price after a discount?', a: 'If sale price is $80 after 20% off: original = sale / (1 - discount) = 80 / 0.8 = $100.' },
        { q: 'What is the difference between percentage point and percent?', a: 'Percentage point is absolute difference (e.g., 5% to 7% = 2 percentage points). Percent change is relative (40% increase).' },
        { q: 'Can percentage exceed 100%?', a: 'Yes. If a value more than doubles, the increase exceeds 100%. E.g., 10 to 25 = 150% increase.' },
      ]}
      related={[
        { href: '/fractions', label: 'Fraction Calculator' },
        { href: '/ratio-calculator', label: 'Ratio Solver' },
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Percentage Calculator', description: 'Percentage calculations: X% of Y, % change, X is what % of Y with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\percentage\\page.tsx', content);
console.log('Updated: percentage/page.tsx');