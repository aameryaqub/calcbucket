import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';

export const metadata: Metadata = {
  title: 'Percentage Calculator — % of, % Change, X is What % of Y',
  description: 'Calculate percentages: X% of Y, percentage change, and what percent X is of Y. Free for US students.',
  alternates: { canonical: 'https://calcbucket.com/percentage' },
};

export default function PercentagePage() {
  return (
    <CalcPageShell
      title="Percentage Calculator" h1="Percentage Calculator"
      intro="Three percentage modes: find X% of Y, calculate percentage change, or determine what percent one number is of another."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Percentage' }]}
      calculator={<FractionCalcSolver mode="percentage" />}
      faqs={[
        { q: 'How is percentage change calculated?', a: '% change = ((new − old) / |old|) × 100. A positive result is an increase; negative is a decrease.' },
        { q: 'What does "X is what % of Y" mean?', a: 'It finds the ratio (X/Y)×100. For example, 15 is 75% of 20.' },
      ]}
      related={[{ href: '/fractions', label: 'Fraction Calculator' }, { href: '/ratio-calculator', label: 'Ratio Solver' }]}
    />
  );
}
