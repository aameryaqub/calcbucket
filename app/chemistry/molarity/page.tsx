import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ChemistrySolver from '@/components/calculators/ChemistrySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Molarity & Concentration Calculator — M = n/V',
  description: 'Calculate molarity, moles of solute, or volume of solution. Free for US chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/chemistry/molarity' },
};

export default function MolarityPage() {
  return (
    <CalcPageShell
      title="Molarity & Concentration Calculator" h1="Molarity Calculator (M = n/V)"
      intro="Solve for molarity (M), moles of solute (n), or volume of solution (V) using the molarity equation."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Molarity' }]}
      formulaBar={<KaTeXBlock latex="M = \frac{n}{V} \quad [\text{mol/L}]" displayMode />}
      calculator={<ChemistrySolver mode="molarity" />}
      faqs={[
        { q: 'What is molarity?', a: 'Molarity (M) is the number of moles of solute dissolved in one liter of solution. 1 M NaCl = 1 mol NaCl per liter.' },
        { q: 'How do I convert mL to L?', a: 'Divide by 1000. For example, 250 mL = 0.25 L. Enter volumes in liters.' },
      ]}
      related={[{ href: '/chemistry/ideal-gas-law', label: 'Ideal Gas Law' }, { href: '/converters/volume', label: 'Volume Converter' }]}
    />
  );
}
