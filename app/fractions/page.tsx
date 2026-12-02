import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import FractionCalcSolver from '@/components/calculators/FractionCalcSolver';

export const metadata: Metadata = {
  title: 'Fraction Calculator — Add, Subtract, Multiply & Divide Fractions',
  description: 'Add, subtract, multiply, and divide fractions and mixed numbers. Results simplified to lowest terms. Free for US math students.',
  alternates: { canonical: 'https://calcbucket.com/fractions' },
};

export default function FractionsPage() {
  return (
    <CalcPageShell
      title="Fraction & Mixed Number Calculator" h1="Fraction Calculator"
      intro="Perform arithmetic on fractions and mixed numbers with automatic simplification to lowest terms."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Fractions' }]}
      calculator={<FractionCalcSolver mode="fraction" />}
      faqs={[
        { q: 'How are results simplified?', a: 'CalcBucket divides numerator and denominator by their GCD (greatest common divisor) to reduce the fraction.' },
        { q: 'How do I enter a mixed number?', a: 'Convert to an improper fraction first: for 2½, enter numerator=5, denominator=2.' },
      ]}
      related={[{ href: '/ratio-calculator', label: 'Ratio & Proportion' }, { href: '/percentage', label: 'Percentage Calculator' }]}
    />
  );
}
