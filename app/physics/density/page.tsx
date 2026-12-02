import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Density Calculator — ρ = m/V',
  description: 'Calculate density, mass, or volume using ρ = m/V. Free for US physics and chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/physics/density' },
};

export default function DensityPage() {
  return (
    <CalcPageShell
      title="Density Calculator" h1="Density Calculator (ρ = m/V)"
      intro="Solve for density, mass, or volume using the fundamental density formula."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Density' }]}
      formulaBar={<KaTeXBlock latex="\rho = \frac{m}{V} \quad [\text{kg/m}^3]" displayMode />}
      calculator={<PhysicsSolver calcType="density" />}
      faqs={[
        { q: 'What is density?', a: 'Density (ρ) is mass per unit volume. Water has a density of 1000 kg/m³ at standard conditions.' },
        { q: 'How do I convert units?', a: 'Use our unit converters for mass and volume before entering values, or convert your result manually.' },
      ]}
      related={[{ href: '/physics/pressure', label: 'Pressure Calculator' }, { href: '/converters/volume', label: 'Volume Converter' }]}
    />
  );
}
