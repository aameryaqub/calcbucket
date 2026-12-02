import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ProbabilitySolver from '@/components/calculators/ProbabilitySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Probability Calculator — Combinations, Permutations & Binomial',
  description: 'Calculate combinations C(n,r), permutations P(n,r), and binomial probability P(X=k). Free for US statistics students.',
  alternates: { canonical: 'https://calcbucket.com/probability' },
};

export default function ProbabilityPage() {
  return (
    <CalcPageShell
      title="Probability Calculator" h1="Probability Calculator"
      intro="Calculate combinations, permutations, and binomial probability distributions."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Probability' }]}
      formulaBar={<KaTeXBlock latex="C(n,r)=\binom{n}{r}=\frac{n!}{r!(n-r)!}\qquad P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}" displayMode />}
      calculator={<ProbabilitySolver />}
      faqs={[
        { q: 'What is the difference between combinations and permutations?', a: 'Permutations count ordered arrangements; combinations count unordered selections. C(5,2)=10, P(5,2)=20.' },
        { q: 'What is binomial probability?', a: 'The probability of exactly k successes in n independent trials, each with probability p.' },
      ]}
      related={[{ href: '/statistics', label: 'Descriptive Statistics' }, { href: '/standard-deviation', label: 'Standard Deviation' }]}
    />
  );
}
