import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Pressure Calculator — P = F/A',
  description: 'Calculate pressure, force, or area using P = F/A. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/pressure' },
};

export default function PressurePage() {
  return (
    <CalcPageShell
      title="Pressure Calculator" h1="Pressure Calculator (P = F/A)"
      intro="Solve for pressure, force, or area using the fundamental pressure equation P = F/A."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Pressure' }]}
      formulaBar={<KaTeXBlock latex="P = \frac{F}{A} \quad [\text{Pa} = \text{N/m}^2]" displayMode />}
      calculator={<PhysicsSolver calcType="pressure" />}
      faqs={[
        { q: 'What is a Pascal?', a: '1 Pascal (Pa) = 1 N/m². Standard atmospheric pressure is 101,325 Pa.' },
        { q: 'How is pressure different from force?', a: 'Pressure distributes force over an area. The same force on a smaller area produces higher pressure.' },
      ]}
      related={[{ href: '/physics/force', label: 'Force Calculator' }, { href: '/physics/density', label: 'Density Calculator' }]}
    />
  );
}
