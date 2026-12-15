import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Logarithm Calculator â€” log, ln, log base n',
  description: 'Calculate natural log (ln), log base 10, and log with any base. Step-by-step for US math students.',
  alternates: { canonical: 'https://calcbucket.com/logarithm' },
};

export default function LogPage() {
  return (
    <CalcPageShell
      title="Logarithm Calculator" h1="Logarithm Calculator"
      intro="Compute log base 10, natural log (ln), or logarithm with any custom base."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Logarithm' }]}
      formulaBar={<KaTeXBlock latex="\log_b(x) = \frac{\ln x}{\ln b}" displayMode />}
      calculator={<AdvancedMathSolver mode="log" />}
      faqs={[
        { q: 'What is the natural log?', a: 'ln(x) is the logarithm base e â‰ˆ 2.71828. Leave the base field blank to compute ln.' },
        { q: 'Why is log(0) undefined?', a: 'No real power of any base equals 0, so log(0) is undefined.' },
      ]}
      related={[{ href: '/exponents', label: 'Exponent Calculator' }, { href: '/trigonometry', label: 'Trigonometry Calculator' }]}
    />
  );
}

