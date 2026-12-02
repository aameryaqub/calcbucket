import type { Metadata } from 'next';
import Link from 'next/link';
import CalcPageShell from '@/components/templates/CalcPageShell';
import UnitConverter from '@/components/calculators/UnitConverter';

export const metadata: Metadata = {
  title: 'Unit Converter Hub — Length, Mass, Volume, Temperature & More',
  description: 'Free unit converter for length, mass, volume, area, temperature, and speed. Used by US students and professionals.',
  alternates: { canonical: 'https://calcbucket.com/unit-converter' },
};

const CONVERTER_LINKS = [
  { href: '/converters/length', label: 'Length', icon: '📏' },
  { href: '/converters/area', label: 'Area', icon: '📐' },
  { href: '/converters/volume', label: 'Volume', icon: '🧪' },
  { href: '/converters/mass', label: 'Mass', icon: '⚖️' },
  { href: '/converters/temperature', label: 'Temperature', icon: '🌡️' },
  { href: '/converters/speed', label: 'Speed', icon: '🚀' },
];

export default function UnitConverterHubPage() {
  return (
    <CalcPageShell
      title="Unit Converter Hub" h1="Universal Unit Converter"
      intro="Convert between units for length, mass, volume, area, temperature, speed, and more."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Unit Converter' }]}
      calculator={
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CONVERTER_LINKS.map(({ href, label, icon }) => (
              <Link key={href} href={href} className="bg-white border border-outline-variant rounded-xl p-5 flex flex-col items-center gap-2 shadow-card hover:shadow-elevated hover:border-secondary transition-all text-center">
                <span className="text-3xl">{icon}</span>
                <span className="font-headline font-semibold text-sm text-on-surface">{label}</span>
              </Link>
            ))}
          </div>
          <UnitConverter category="length" />
        </div>
      }
      faqs={[
        { q: 'Which unit systems are covered?', a: 'CalcBucket covers SI (metric), US customary, and Imperial units across all categories.' },
      ]}
      related={[{ href: '/physics/force', label: 'Force Calculator' }, { href: '/physics/density', label: 'Density Calculator' }]}
    />
  );
}
