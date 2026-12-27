import type { Metadata } from 'next';
import Link from 'next/link';
import OhmsLawSolver from '@/components/calculators/OhmsLawSolver';
import AeoQuickSummary from '@/components/templates/AeoQuickSummary';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: "Ohm's Law & Circuit Power Calculator — V, I, R, P",
  description: "Calculate voltage, current, resistance, and power using Ohm's Law (V = IR) and Joule's power equation (P = VI). Step-by-step solutions for physics students.",
  alternates: { canonical: 'https://calcbucket.com/physics/ohms-law' },
  openGraph: {
    title: "Ohm's Law Calculator — CalcBucket",
    description: 'Solve for V, I, R, or P with step-by-step circuit analysis. Free for US physics students.',
    url: 'https://calcbucket.com/physics/ohms-law',
  },
};

const FAQS = [
  { q: "What is Ohm's Law?", a: "Ohm's Law states that V = IR — voltage equals current multiplied by resistance. It applies to linear (ohmic) conductors at constant temperature." },
  { q: 'How is power calculated in a circuit?', a: 'Power can be found via P = VI = I²R = V²/R depending on which quantities are known. The solver uses the most direct formula given your inputs.' },
  { q: 'What units are supported?', a: 'Voltage: mV, V, kV. Current: mA, A. Resistance: Ω, kΩ, MΩ. Power: W, kW, MW. All results are shown in SI base units.' },
  { q: "Does Ohm's Law work for AC circuits?", a: "Ohm's Law in this form applies to DC circuits and resistive AC loads. For reactive AC circuits with inductors or capacitors, impedance (Z) replaces resistance." },
];

export default function OhmsLawPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: "Ohm's Law Calculator",
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'Any',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: 'https://calcbucket.com/physics/ohms-law',
        })}}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcbucket.com' },
            { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://calcbucket.com/calculators' },
            { '@type': 'ListItem', position: 3, name: "Ohm's Law" },
          ],
        })}}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        })}}
      />

      <div className="bg-primary-container py-8">
        <div className="max-w-5xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/calculators" className="hover:text-white">Calculators</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">Ohm's Law</li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">
            Ohm's Law & Circuit Power Calculator
          </h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Solve for Voltage (V), Current (I), Resistance (R), or Power (P). Enter any two known values for instant results with step-by-step derivation.
          </p>
        </div>
      </div>

      {/* Formula */}
      <div className="bg-white border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 py-4 overflow-x-auto">
          <KaTeXBlock latex="V = IR \\qquad P = VI = I^2 R = \\dfrac{V^2}{R}" displayMode />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Calculator */}
        <OhmsLawSolver />

        <AeoQuickSummary
          title="Ohm's Law & Circuit Power"
          data={{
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
        />

        {/* Variable reference */}
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card">
          <h2 className="font-headline text-xl font-bold text-on-surface mb-4">Variable Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th className="text-left py-2 pr-4 font-semibold text-on-surface">Variable</th>
                  <th className="text-left py-2 pr-4 font-semibold">Symbol</th>
                  <th className="text-left py-2 pr-4 font-semibold">SI Unit</th>
                  <th className="text-left py-2 font-semibold">Formula</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {[
                  { name: 'Voltage', sym: 'V', unit: 'Volt (V)', formula: 'V = IR = P/I = √(PR)' },
                  { name: 'Current', sym: 'I', unit: 'Ampere (A)', formula: 'I = V/R = P/V = √(P/R)' },
                  { name: 'Resistance', sym: 'R', unit: 'Ohm (Ω)', formula: 'R = V/I = V²/P = P/I²' },
                  { name: 'Power', sym: 'P', unit: 'Watt (W)', formula: 'P = VI = I²R = V²/R' },
                ].map(r => (
                  <tr key={r.name}>
                    <td className="py-2 pr-4 font-medium text-on-surface">{r.name}</td>
                    <td className="py-2 pr-4 font-mono text-secondary">{r.sym}</td>
                    <td className="py-2 pr-4 text-on-surface/70">{r.unit}</td>
                    <td className="py-2 font-mono text-xs text-on-surface/60">{r.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="font-headline text-xl font-bold text-on-surface mb-4">Frequently Asked Questions</h2>
          <dl className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="border border-outline-variant rounded-xl p-5 bg-white shadow-card">
                <dt className="font-semibold text-on-surface mb-1">{q}</dt>
                <dd className="text-sm text-on-surface/70 leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related */}
        <section>
          <h2 className="font-headline text-lg font-bold text-on-surface mb-3">Related Physics Calculators</h2>
          <div className="flex gap-3 flex-wrap">
            {[
              { href: '/physics/force', label: 'Force Calculator (F = ma)' },
              { href: '/physics/energy', label: 'Energy & Work Calculator' },
              { href: '/physics/acceleration', label: 'Acceleration & SUVAT Solver' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="px-4 py-2 rounded-xl bg-white border border-outline-variant text-sm font-medium hover:bg-surface-container-low hover:border-secondary transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
