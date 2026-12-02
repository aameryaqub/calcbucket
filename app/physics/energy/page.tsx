import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Energy & Work Calculator — W = Fd·cos(θ)',
  description: 'Calculate work, force, or distance using W = Fd·cos(θ). Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/energy' },
};

export default function EnergyPage() {
  return (
    <CalcPageShell
      title="Energy & Work Calculator" h1="Energy & Work Calculator"
      intro="Calculate mechanical work (W = Fd·cosθ), or solve for force or distance given work done."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Energy & Work' }]}
      formulaBar={<KaTeXBlock latex="W = Fd\cos\theta \quad [\text{Joules}]" displayMode />}
      calculator={<PhysicsSolver calcType="energy" />}
      faqs={[
        { q: 'What is mechanical work?', a: 'Work equals the component of force along the displacement times distance. When θ=0°, W = Fd.' },
        { q: 'What units are used?', a: 'Force in Newtons, distance in meters, angle in degrees. Result is in Joules (J = N·m).' },
      ]}
      related={[{ href: '/physics/force', label: 'Force Calculator' }, { href: '/physics/acceleration', label: 'Acceleration Solver' }]}
    />
  );
}
