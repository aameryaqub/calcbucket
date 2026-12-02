import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Acceleration Calculator — SUVAT Equations',
  description: 'Calculate acceleration, initial/final velocity, or time using SUVAT kinematics. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/acceleration' },
};

export default function AccelerationPage() {
  return (
    <CalcPageShell
      title="Acceleration & SUVAT Calculator" h1="Acceleration Calculator (SUVAT)"
      intro="Solve for acceleration (a), final velocity (v), initial velocity (u), or time (t) using kinematic equations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Acceleration' }]}
      formulaBar={<KaTeXBlock latex="a = \frac{v - u}{t}, \quad v = u + at" displayMode />}
      calculator={<PhysicsSolver calcType="acceleration" />}
      faqs={[
        { q: 'What are SUVAT equations?', a: 'SUVAT refers to the five kinematic variables: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time). This solver covers the core acceleration relation.' },
        { q: 'What units should I use?', a: 'Velocities in m/s, time in seconds, acceleration in m/s².' },
      ]}
      related={[{ href: '/physics/force', label: 'Force Calculator' }, { href: '/physics/energy', label: 'Energy & Work' }]}
    />
  );
}
