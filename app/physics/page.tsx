import type { Metadata } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import DisciplineHubShell from '@/components/templates/DisciplineHubShell';

export const metadata: Metadata = {
  title: 'Applied Physics & Mechanics Calculators',
  description: "Free physics and chemistry calculators: Ohm's Law, kinematics acceleration, Newton's F=ma, kinetic & potential energy, density, pressure, molarity, and ideal gas law.",
  alternates: { canonical: 'https://calcbucket.com/physics' },
};

export default function PhysicsHubPage() {
  const calculators = ALL_CALCULATORS.filter(
    c => c.category === 'Physics' || c.id === 'unit-converter'
  );

  return (
    <DisciplineHubShell
      title="Applied Physics & Mechanics"
      eyebrow="STEM Discipline Hub"
      slug="/physics"
      description="Coupled parameter solvers for circuits, kinematics, Newtonian mechanics, fluid pressure, thermodynamics, and NIST-aligned unit conversions."
      calculators={calculators}
      relatedDisciplines={[
        { label: 'CODATA 2022 Constants', href: '/constants', summary: 'Reference table of exact SI & CODATA physical constants.' },
        { label: 'Calculus & Analysis', href: '/calculus', summary: 'Derivatives, integrals, and 2D graphing.' },
        { label: 'Linear Algebra & Matrices', href: '/linear-algebra', summary: 'Matrix solvers and simultaneous equations.' },
      ]}
    />
  );
}
