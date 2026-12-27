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
      aeo={{
        definition:
          "Ohm's Law states that the electric current through a linear conductor is directly proportional to applied voltage and inversely proportional to resistance (V = I × R). Combined with Joule's Law (P = V × I), any two known circuit values determine the remaining two.",
        formulaLatex: 'V = I \\times R, \\quad P = V \\times I = I^2 R = \\frac{V^2}{R}',
        formulaText: 'V = I * R | I = V / R | R = V / I | P = V * I',
        steps: [
          'Select the target variable you want to solve (Voltage, Current, Resistance, or Power).',
          'Enter any two known circuit parameters in Volts, Amps, Ohms, or Watts.',
          'Click Solve to view the computed values and step-by-step algebraic proof.',
        ],
      }}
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
      relatedGuides={['ohms-law-triangle-and-practice-problems']}
      jsonLd={{
        name: "Ohm's Law & Circuit Power Calculator",
        url: 'https://calcbucket.com/calculators/ohms-law',
      }}
    />
  );
}
