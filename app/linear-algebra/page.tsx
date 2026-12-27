import type { Metadata } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import DisciplineHubShell from '@/components/templates/DisciplineHubShell';

export const metadata: Metadata = {
  title: 'Linear Algebra & Matrix Calculators',
  description: 'Matrix determinants, inverses, RREF Gaussian elimination, simultaneous equation solvers, quadratic roots, and complex numbers.',
  alternates: { canonical: 'https://calcbucket.com/linear-algebra' },
};

const LINEAR_ALGEBRA_IDS = new Set([
  'matrix',
  'equation-solver',
  'quadratic',
  'complex',
  'fractions',
  'ratio-calculator',
]);

export default function LinearAlgebraHubPage() {
  const calculators = ALL_CALCULATORS.filter(c => LINEAR_ALGEBRA_IDS.has(c.id));

  return (
    <DisciplineHubShell
      title="Linear Algebra & Matrices"
      eyebrow="STEM Discipline Hub"
      slug="/linear-algebra"
      description="Compute matrix determinants, inverses, eigenvalues, RREF echelon forms, simultaneous linear systems, and complex number arithmetic."
      calculators={calculators}
      relatedDisciplines={[
        { label: 'Calculus & Analysis', href: '/calculus', summary: 'Derivatives, integrals, graphing, and transcendental math.' },
        { label: 'Applied Physics & Mechanics', href: '/physics', summary: "Ohm's law, kinematics, force, energy, and gas laws." },
        { label: 'Computer Systems & Bitwise ALU', href: '/computer-systems', summary: '64-bit programmer logic, hex/bin, and scientific notation.' },
      ]}
    />
  );
}
