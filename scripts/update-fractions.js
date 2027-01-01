const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Fraction Calculator - Add, Subtract, Multiply & Divide Fractions',
  description: 'Add, subtract, multiply, and divide fractions and mixed numbers with step-by-step solutions. Results simplified to lowest terms. Free for US math students.',
  alternates: { canonical: 'https://calcbucket.com/fractions' },
};

export default function FractionsPage() {
  return (
    <CalcPageShell
      title="Fraction & Mixed Number Calculator"
      h1="Fraction Calculator"
      intro="Perform arithmetic on fractions and mixed numbers with automatic simplification to lowest terms and step-by-step derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Fractions' }]}
      formulaBar={<KaTeXBlock latex="\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}  |  \\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}  |  \\frac{a}{b} \\div \\frac{c}{d} = \\frac{ad}{bc}" displayMode />}
      calculator={<FractionCalcSolver mode="fraction" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Fraction Operations</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Add/Subtract</h3>
              <p className="text-on-surface/70 font-mono">a/b ± c/d = (ad ± bc)/bd</p>
              <p className="text-xs text-on-surface/60 mt-1">Common denominator</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Multiply</h3>
              <p className="text-on-surface/70 font-mono">a/b × c/d = ac/bd</p>
              <p className="text-xs text-on-surface/60 mt-1">Multiply across</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Divide</h3>
              <p className="text-on-surface/70 font-mono">a/b ÷ c/d = a/b × d/c = ad/bc</p>
              <p className="text-xs text-on-surface/60 mt-1">Multiply by reciprocal</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Simplify</h3>
              <p className="text-on-surface/70 font-mono">Divide by GCD</p>
              <p className="text-xs text-on-surface/60 mt-1">12/8 → 3/2 (GCD=4)</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Adding Fractions</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Add 2/3 + 3/4.</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Find common denominator: LCM(3,4) = 12</li>
              <li>Convert: 2/3 = 8/12, 3/4 = 9/12</li>
              <li>Add: 8/12 + 9/12 = 17/12</li>
              <li>17/12 = 1 5/12 (mixed number)</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 17/12 = 1 5/12</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'How are results simplified?', a: 'CalcBucket divides numerator and denominator by their GCD (greatest common divisor) to reduce the fraction.' },
        { q: 'How do I enter a mixed number?', a: 'Convert to an improper fraction first: for 2½, enter numerator=5, denominator=2.' },
        { q: 'What if the denominator is negative?', a: 'The calculator normalizes by moving the negative sign to the numerator. -3/4 becomes 3/-4 → -3/4.' },
        { q: 'How do I divide fractions?', a: 'Multiply by the reciprocal: a/b ÷ c/d = a/b × d/c. Flip the second fraction and multiply.' },
        { q: 'Can the calculator handle negative fractions?', a: 'Yes. Enter negative signs in the numerator. E.g., -3/4 for negative three-quarters.' },
      ]}
      related={[
        { href: '/ratio-calculator', label: 'Ratio & Proportion' },
        { href: '/percentage', label: 'Percentage Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/statistics', label: 'Descriptive Statistics' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Fraction Calculator', description: 'Fraction arithmetic with simplification and step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\fractions\\page.tsx', content);
console.log('Updated: fractions/page.tsx');