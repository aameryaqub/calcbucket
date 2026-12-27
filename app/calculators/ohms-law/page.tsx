import type { Metadata } from 'next';
import OhmsLawSolver from '@/components/calculators/OhmsLawSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  "Ohm's Law & Circuit Power Calculator (V=IR)",
  "Calculate Voltage (V), Current (I), Resistance (R), and Power (P) using Ohm's Law and Joule's Law with instant step-by-step circuit derivations.",
  '/calculators/ohms-law'
);

export default function CalculatorsOhmsLawPage() {
  return (
    <CalcPageShell
      title="Ohm's Law & Circuit Power Calculator"
      h1="Ohm's Law & Circuit Power Calculator"
      intro="Enter any two electrical parameters (Voltage, Current, Resistance, or Power) to solve the remaining circuit values with unit conversions."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Physics', href: '/physics' },
        { label: "Ohm's Law" },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="V = I \cdot R, \quad P = V \cdot I = I^2 R = \frac{V^2}{R}" />
        </div>
      }
      calculator={<OhmsLawSolver />}
      faqs={[
        {
          q: "How do I use Ohm's Law calculator?",
          a: 'Provide any two known quantities among Voltage (V), Current (I), Resistance (R), and Power (P), and the solver derives the remaining two automatically.',
        },
      ]}
      related={[
        { href: '/physics/force', label: 'Force Calculator' },
        { href: '/physics/energy', label: 'Energy Calculator' },
        { href: '/physics/pressure', label: 'Pressure Calculator' },
        { href: '/physics', label: 'Physics Hub' },
      ]}
      jsonLd={{
        name: "Ohm's Law & Circuit Power Calculator",
        url: 'https://calcbucket.com/calculators/ohms-law',
      }}
    />
  );
}
