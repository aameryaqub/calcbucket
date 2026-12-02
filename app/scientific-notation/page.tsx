import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Scientific Notation Calculator — Convert & Compute',
  description: 'Convert numbers to and from scientific notation (a × 10^n). Free for US physics and chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/scientific-notation' },
};

export default function ScientificNotationPage() {
  return (
    <CalcPageShell
      title="Scientific Notation Calculator" h1="Scientific Notation Calculator"
      intro="Convert any number to standard scientific notation (coefficient × 10^exponent)."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Scientific Notation' }]}
      formulaBar={<KaTeXBlock latex="N = a \times 10^n, \quad 1 \le |a| < 10" displayMode />}
      calculator={<AdvancedMathSolver mode="notation" />}
      faqs={[
        { q: 'What is scientific notation?', a: 'A way to express very large or small numbers as a × 10^n, where 1 ≤ |a| < 10.' },
        { q: 'How do I enter Avogadro\'s number?', a: 'Enter 602200000000000000000000, and the calculator converts it to 6.022 × 10^23.' },
      ]}
      related={[{ href: '/exponents', label: 'Exponent Calculator' }, { href: '/physics/ohms-law', label: "Ohm's Law Calculator" }]}
    />
  );
}
