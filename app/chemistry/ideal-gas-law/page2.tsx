import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ChemistrySolver from '@/components/calculators/ChemistrySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Ideal Gas Law Calculator â€” PV = nRT',
  description: 'Solve for pressure, volume, moles, or temperature using the ideal gas law PV = nRT. Free for US chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/chemistry/ideal-gas-law' },
};

export default function IdealGasPage() {
  return (
    <CalcPageShell
      title="Ideal Gas Law Calculator" h1="Ideal Gas Law Calculator (PV = nRT)"
      intro="Solve for any variable in PV = nRT. Uses R = 0.082057 LÂ·atm/molÂ·K."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Ideal Gas Law' }]}
      formulaBar={<KaTeXBlock latex="PV = nRT, \quad R = 0.082057 \;\text{LÂ·atm/molÂ·K}" displayMode />}
      calculator={<ChemistrySolver mode="ideal-gas" />}
      faqs={[
        { q: 'What is R (gas constant)?', a: 'R = 8.314 J/(molÂ·K) or 0.082057 LÂ·atm/(molÂ·K). This calculator uses the LÂ·atm version for practical chemistry calculations.' },
        { q: 'What are STP conditions?', a: 'At STP (Standard Temperature and Pressure): T = 273.15 K (0Â°C), P = 1 atm. 1 mole of ideal gas occupies 22.414 L.' },
      ]}
      related={[{ href: '/chemistry/molarity', label: 'Molarity Calculator' }, { href: '/converters/temperature', label: 'Temperature Converter' }]}
    />
  );
}

