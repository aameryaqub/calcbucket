import type { Metadata } from 'next';
import { ALL_CALCULATORS } from '@/config/calculators.config';
import DisciplineHubShell from '@/components/templates/DisciplineHubShell';

export const metadata: Metadata = {
  title: 'Computer Systems & Bitwise ALU Calculators',
  description: '64-bit programmer calculator, hexadecimal/binary/octal converter, bitwise logic, probability, statistics, and scientific notation tools.',
  alternates: { canonical: 'https://calcbucket.com/computer-systems' },
};

const CS_IDS = new Set([
  'programmer',
  'scientific-notation',
  'probability',
  'statistics',
  'standard-deviation',
  'mean-median-mode',
  'unit-converter',
]);

export default function ComputerSystemsHubPage() {
  const calculators = ALL_CALCULATORS.filter(c => CS_IDS.has(c.id));

  return (
    <DisciplineHubShell
      title="Computer Systems & Bitwise ALU"
      eyebrow="STEM Discipline Hub"
      slug="/computer-systems"
      description="64-bit integer registers, two's complement arithmetic, bitwise ALU operations, discrete probability, and floating-point scientific notation."
      calculators={calculators}
      relatedDisciplines={[
        { label: 'Linear Algebra & Matrices', href: '/linear-algebra', summary: 'Determinants, inverses, RREF, and linear systems.' },
        { label: 'Calculus & Analysis', href: '/calculus', summary: 'Derivatives, integrals, and 2D graphing.' },
        { label: 'Applied Physics & Mechanics', href: '/physics', summary: "Ohm's law, circuits, mechanics, and gas laws." },
      ]}
    />
  );
}
