import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';

export const metadata: Metadata = {
  title: 'Ratio & Proportion Calculator — Simplify & Solve',
  description: 'Simplify ratios and solve proportion problems (A:B = C:x). Free for US math and science students.',
  alternates: { canonical: 'https://calcbucket.com/ratio-calculator' },
};

export default function RatioPage() {
  return (
    <CalcPageShell
      title="Ratio & Proportion Calculator" h1="Ratio & Proportion Calculator"
      intro="Simplify a ratio A:B to lowest terms, or find the missing value in a proportion A:B = C:x."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Ratio Calculator' }]}
      calculator={<FractionCalcSolver mode="ratio" />}
      faqs={[
        { q: 'What is a proportion?', a: 'A proportion states that two ratios are equal: A/B = C/x. If A, B, C are known, x = B×C/A.' },
        { q: 'How are ratios simplified?', a: 'Divide both terms by their GCD. For example, 12:8 simplifies to 3:2.' },
      ]}
      related={[{ href: '/fractions', label: 'Fraction Calculator' }, { href: '/percentage', label: 'Percentage Calculator' }]}
    />
  );
}
