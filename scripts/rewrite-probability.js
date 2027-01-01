const fs = require('fs');

const probabilityContent = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ProbabilitySolver from '@/components/calculators/ProbabilitySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Probability Calculator - Combinations, Permutations & Binomial',
  description: 'Calculate combinations C(n,r), permutations P(n,r), and binomial probability P(X=k) with step-by-step solutions. Free for US statistics students.',
  alternates: { canonical: 'https://calcbucket.com/probability' },
};

export default function ProbabilityPage() {
  return (
    <CalcPageShell
      title="Probability Calculator"
      h1="Probability Calculator"
      intro="Compute combinations C(n,r), permutations P(n,r), and binomial probability distributions with full step-by-step derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Probability' }]}
      formulaBar={<KaTeXBlock latex="C(n,r)=\\\\binom{n}{r}=\\\\frac{n!}{r!(n-r)!}\\\\quad P(n,r)=\\\\frac{n!}{(n-r)!}\\\\quad P(X=k)=\\\\binom{n}{k}p^k(1-p)^{{{{n-k}}}}" displayMode />}
      calculator={<ProbabilitySolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Probability Fundamentals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Combinations C(n,r)</h3>
              <p className="text-on-surface/70 font-mono">n! / (r!(n-r)!)</p>
              <p className="text-xs text-on-surface/60 mt-1">Order does NOT matter</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Permutations P(n,r)</h3>
              <p className="text-on-surface/70 font-mono">n! / (n-r)!</p>
              <p className="text-xs text-on-surface/60 mt-1">Order DOES matter</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Binomial Distribution</h3>
              <p className="text-on-surface/70 font-mono">P(X=k) = C(n,k) * p^k * (1-p)^{{{{n-k}}}}</p>
              <p className="text-xs text-on-surface/60 mt-1">Exactly k successes in n trials</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Binomial Probability</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> A fair coin is flipped 10 times. What is the probability of exactly 6 heads?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Identify: n = 10 trials, k = 6 successes, p = 0.5 (fair coin)</li>
              <li>Compute C(10,6) = 10!/(6!4!) = 210</li>
              <li>Calculate p^k = 0.5^6 = 0.015625</li>
              <li>Calculate (1-p)^{{{{n-k}}}} = 0.5^4 = 0.0625</li>
              <li>Multiply: 210 * 0.015625 * 0.0625 = 0.205078</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: P(X=6) ≈ 0.2051 (20.51%)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is the difference between combinations and permutations?', a: 'Permutations count ordered arrangements; combinations count unordered selections. C(5,2)=10, P(5,2)=20.' },
        { q: 'What is binomial probability?', a: 'The probability of exactly k successes in n independent trials, each with probability p. Formula: P(X=k) = C(n,k) * p^k * (1-p)^{{{{n-k}}}}.' },
        { q: 'When should I use combinations vs permutations?', a: 'Use combinations when order does not matter (e.g., lottery numbers, committee selection). Use permutations when order matters (e.g., race rankings, password arrangements).' },
        { q: 'What are the requirements for a binomial distribution?', a: 'Fixed number of trials (n), independent trials, only two outcomes (success/failure), constant probability of success (p).' },
        { q: 'How do I calculate "at least k" or "at most k" probabilities?', a: 'Sum individual probabilities: P(X >= k) = Sum_{i=k}^n P(X=i). Use the complement rule for "at most": P(X <= k) = 1 - P(X > k).' },
      ]}
      related={[
        { href: '/statistics', label: 'Descriptive Statistics' },
        { href: '/standard-deviation', label: 'Standard Deviation' },
        { href: '/mean-median-mode', label: 'Mean, Median & Mode' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/calculus', label: 'Calculus Hub' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Probability Calculator', description: 'Combinations, permutations, and binomial probability with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\probability\\page.tsx', probabilityContent);
console.log('Rewrote probability page');