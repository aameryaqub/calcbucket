import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';
import ConstantsReference from '@/components/ui/ConstantsReference';

export const metadata: Metadata = calcPageMetadata(
  'CODATA 2022 Physical Constants Reference',
  'Searchable reference table of exact SI and CODATA 2022 fundamental physical constants including speed of light, Planck constant, Boltzmann constant, and more.',
  '/constants'
);

export default function ConstantsPage() {
  return (
    <CalcPageShell
      title="CODATA 2022 Physical Constants"
      h1="CODATA 2022 Physical Constants"
      intro="Exact SI and CODATA 2022 recommended values for universal, electromagnetic, thermodynamic, and atomic constants with one-click copy."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Physics', href: '/physics' },
        { label: 'CODATA 2022 Constants' },
      ]}
      calculator={<ConstantsReference />}
      related={[
        { href: '/physics', label: 'Physics Hub' },
        { href: '/chemistry/ideal-gas-law', label: 'Ideal Gas Law (R)' },
        { href: '/physics/energy', label: 'Energy Calculator' },
        { href: '/scientific-notation', label: 'Scientific Notation' },
      ]}
    />
  );
}
