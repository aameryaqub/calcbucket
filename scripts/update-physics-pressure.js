const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Pressure Calculator - P = F/A',
  description: 'Calculate pressure, force, or area using P = F/A with step-by-step solutions. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/pressure' },
};

export default function PressurePage() {
  return (
    <CalcPageShell
      title="Pressure Calculator"
      h1="Pressure Calculator (P = F/A)"
      intro="Solve for pressure, force, or area using the fundamental pressure equation P = F/A with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Pressure' }]}
      formulaBar={<KaTeXBlock latex="P = \\frac{F}{A} \\quad [\\text{Pa} = \\text{N/m}^2]" displayMode />}
      calculator={<PhysicsSolver calcType="pressure" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Pressure Formula</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Pressure (P)</h3>
              <p className="text-on-surface/70 font-mono">P = F/A</p>
              <p className="text-xs text-on-surface/60 mt-1">Pascal (Pa)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Force (F)</h3>
              <p className="text-on-surface/70 font-mono">F = PA</p>
              <p className="text-xs text-on-surface/60 mt-1">Newton (N)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Area (A)</h3>
              <p className="text-on-surface/70 font-mono">A = F/P</p>
              <p className="text-xs text-on-surface/60 mt-1">m²</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Hydraulic Press</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> A hydraulic press applies 5000 N over a piston area of 0.02 m². What is the pressure?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Given: F = 5000 N, A = 0.02 m²</li>
              <li>P = F/A = 5000 / 0.02</li>
              <li>P = 250,000 Pa = 250 kPa</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: P = 250,000 Pa (250 kPa ≈ 2.47 atm)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is a Pascal?', a: '1 Pascal (Pa) = 1 N/m². Standard atmospheric pressure is 101,325 Pa.' },
        { q: 'How is pressure different from force?', a: 'Pressure distributes force over an area. The same force on a smaller area produces higher pressure.' },
        { q: 'What are common pressure units?', a: 'Pa (Pascal), kPa, atm (101.325 kPa), bar (100 kPa), psi (6895 Pa), mmHg (133 Pa).' },
        { q: 'What is atmospheric pressure?', a: 'Standard atmospheric pressure = 101,325 Pa = 101.325 kPa = 1 atm = 760 mmHg = 14.7 psi.' },
        { q: 'How does pressure vary with depth in a fluid?', a: 'P = P₀ + ρgh, where P₀ is surface pressure, ρ is fluid density, g is gravity, h is depth.' },
      ]}
      related={[
        { href: '/physics/force', label: 'Force Calculator' },
        { href: '/physics/density', label: 'Density Calculator' },
        { href: '/physics/energy', label: 'Energy & Work' },
        { href: '/converters/mass', label: 'Mass Converter' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Pressure Calculator', description: 'Pressure, force, area solver (P = F/A) with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\physics\\pressure\\page.tsx', content);
console.log('Updated: physics/pressure/page.tsx');