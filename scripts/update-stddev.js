const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import StatsSolver from '@/components/calculators/StatsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Standard Deviation Calculator - Population & Sample',
  description: 'Calculate population and sample standard deviation and variance for any data set with step-by-step solutions. Free for US statistics students.',
  alternates: { canonical: 'https://calcbucket.com/standard-deviation' },
};

export default function StdDevPage() {
  return (
    <CalcPageShell
      title="Standard Deviation Calculator"
      h1="Standard Deviation Calculator"
      intro="Compute population standard deviation (σ), sample standard deviation (s), variance (σ², s²), and all descriptive statistics for your data set."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Standard Deviation' }]}
      formulaBar={<KaTeXBlock latex="σ = √(Σ(xᵢ - μ)²/N)  |  s = √(Σ(xᵢ - x̄)²/(n-1))  |  σ² = Σ(xᵢ - μ)²/N" displayMode />}
      calculator={<StatsSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Standard Deviation & Variance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Population (σ, σ²)</h3>
              <p className="text-on-surface/70 font-mono">σ = √(Σ(xᵢ - μ)²/N)</p>
              <p className="text-xs text-on-surface/60 mt-1">Divide by N</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Sample (s, s²)</h3>
              <p className="text-on-surface/70 font-mono">s = √(Σ(xᵢ - x̄)²/(n-1))</p>
              <p className="text-xs text-on-surface/60 mt-1">Bessel's correction (n-1)</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Sample Std Dev</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Find the sample standard deviation of [4, 8, 6, 5, 3, 7].</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Mean x̄ = (4+8+6+5+3+7)/6 = 33/6 = 5.5</li>
              <li>Squared deviations: (4-5.5)²=2.25, (8-5.5)²=6.25, (6-5.5)²=0.25, (5-5.5)²=0.25, (3-5.5)²=6.25, (7-5.5)²=2.25</li>
              <li>Sum of squared deviations = 17.5</li>
              <li>Sample variance s² = 17.5/(6-1) = 3.5</li>
              <li>Sample std dev s = √3.5 ≈ 1.87</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: s ≈ 1.87, s² = 3.5</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'Population vs sample standard deviation?', a: 'Population std dev divides by N; sample std dev divides by N−1 (Bessel\\'s correction). This calculator uses sample standard deviation by default.' },
        { q: 'What does a low standard deviation mean?', a: 'A low σ means data points cluster close to the mean. A high σ means values are more spread out.' },
        { q: 'Why use N-1 for sample standard deviation?', a: 'Bessel\\'s correction (N-1) corrects the bias in estimating population variance from a sample, giving an unbiased estimator.' },
        { q: 'What is the relationship between variance and standard deviation?', a: 'Standard deviation is the square root of variance. Variance = σ², Standard Deviation = σ = √(variance).' },
        { q: 'Can standard deviation be negative?', a: 'No. Standard deviation is always ≥ 0 since it\\'s the square root of the average of squared deviations.' },
      ]}
      related={[
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/mean-median-mode', label: 'Mean, Median & Mode' },
        { href: '/probability', label: 'Probability Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Standard Deviation Calculator', description: 'Population and sample standard deviation with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\standard-deviation\\page.tsx', content);
console.log('Updated: standard-deviation/page.tsx');