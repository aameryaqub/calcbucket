import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Exponent & Power Calculator — b^n, nth roots',
  description: 'Calculate any base raised to any power, including fractional and negative exponents. Free for US STEM students.',
  alternates: { canonical: 'https://calcbucket.com/exponents' },
};

export default function ExponentsPage() {
  return (
    <CalcPageShell
      title="Exponent & Power Calculator" h1="Exponent & Power Calculator"
      intro="Compute b^n for any real base and exponent, including fractional powers and roots."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Exponents' }]}
      formulaBar={<KaTeXBlock latex="b^n,\quad b^{1/n} = \sqrt[n]{b},\quad b^{-n} = \frac{1}{b^n}" displayMode />}
      calculator={<AdvancedMathSolver mode="exp" />}
      faqs={[
        { q: 'What is a negative exponent?', a: 'b⁻ⁿ = 1/bⁿ. For example, 2⁻³ = 1/8 = 0.125.' },
        { q: 'How do I compute square root?', a: 'Enter 0.5 as the exponent, e.g. base=9, exponent=0.5 gives 3.' },
      ]}
      related={[{ href: '/logarithm', label: 'Logarithm Calculator' }, { href: '/scientific-notation', label: 'Scientific Notation' }]}
    />
  );
}
