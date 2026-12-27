import type { Metadata } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import DisciplineHubShell from '@/components/templates/DisciplineHubShell';

export const metadata: Metadata = {
  title: 'Calculus & Analysis Calculators',
  description: 'Free calculus calculators for derivatives, definite and indefinite integrals, 2D function graphing, logarithms, and exponents with step-by-step proofs.',
  alternates: { canonical: 'https://calcbucket.com/calculus' },
};

const CALCULUS_IDS = new Set([
  'derivatives',
  'integrals',
  'graphing',
  'logarithm',
  'exponents',
  'trigonometry',
  'scientific',
]);

export default function CalculusHubPage() {
  const calculators = ALL_CALCULATORS.filter(c => CALCULUS_IDS.has(c.id));

  return (
    <DisciplineHubShell
      title="Calculus & Analysis"
      eyebrow="STEM Discipline Hub"
      slug="/calculus"
      description="Symbolic differentiation, definite and indefinite integration, 2D function plotting, and transcendental analysis with step-by-step derivations."
      calculators={calculators}
      relatedDisciplines={[
        { label: 'Linear Algebra & Matrices', href: '/linear-algebra', summary: 'Determinants, inverses, RREF, and linear systems.' },
        { label: 'Applied Physics & Mechanics', href: '/physics', summary: "Ohm's law, kinematics, force, energy, and gas laws." },
        { label: 'Computer Systems & Bitwise ALU', href: '/computer-systems', summary: '64-bit programmer logic, hex/bin, and scientific notation.' },
      ]}
    />
  );
}
