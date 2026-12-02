import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Force Calculator — F = ma (Newton\'s Second Law)',
  description: 'Calculate force, mass, or acceleration using F = ma. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/force' },
};

export default function ForcePage() {
  return (
    <CalcPageShell
      title="Force Calculator (F = ma)" h1="Force Calculator — Newton's Second Law"
      intro="Solve for force, mass, or acceleration using Newton's Second Law: F = ma."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Force Calculator' }]}
      formulaBar={<KaTeXBlock latex="F = ma \quad [\text{Newtons}]" displayMode />}
      calculator={<PhysicsSolver calcType="force" />}
      faqs={[
        { q: 'What is Newton\'s Second Law?', a: 'F = ma: a net force (F) on an object equals its mass (m) times its acceleration (a). The SI unit of force is the Newton (N = kg·m/s²).' },
        { q: 'What if acceleration is negative?', a: 'A negative acceleration (deceleration) means the force acts opposite to the direction of motion.' },
      ]}
      related={[{ href: '/physics/ohms-law', label: "Ohm's Law" }, { href: '/physics/energy', label: 'Energy & Work' }, { href: '/physics/acceleration', label: 'Acceleration Solver' }]}
    />
  );
}
