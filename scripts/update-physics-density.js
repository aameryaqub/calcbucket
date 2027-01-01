const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Density Calculator - ρ = m/V',
  description: 'Calculate density, mass, or volume using ρ = m/V with step-by-step solutions. Free for US physics and chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/physics/density' },
};

export default function DensityPage() {
  return (
    <CalcPageShell
      title="Density Calculator"
      h1="Density Calculator (ρ = m/V)"
      intro="Solve for density, mass, or volume using the fundamental density formula with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Density' }]}
      formulaBar={<KaTeXBlock latex="\\rho = \\frac{m}{V} \\quad [\\text{kg/m}^3]" displayMode />}
      calculator={<PhysicsSolver calcType="density" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Density Formula</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Density (ρ)</h3>
              <p className="text-on-surface/70 font-mono">ρ = m/V</p>
              <p className="text-xs text-on-surface/60 mt-1">kg/m³</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Mass (m)</h3>
              <p className="text-on-surface/70 font-mono">m = ρV</p>
              <p className="text-xs text-on-surface/60 mt-1">kg</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Volume (V)</h3>
              <p className="text-on-surface/70 font-mono">V = m/ρ</p>
              <p className="text-xs text-on-surface/60 mt-1">m³</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Identifying a Metal</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> A metal block has mass 2.5 kg and volume 0.0003125 m³. What is its density?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Given: m = 2.5 kg, V = 0.0003125 m³</li>
              <li>ρ = m/V = 2.5 / 0.0003125</li>
              <li>ρ = 8000 kg/m³</li>
              <li>This matches iron/steel density (~7870 kg/m³)</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: ρ = 8000 kg/m³ (likely iron/steel)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is density?', a: 'Density (ρ) is mass per unit volume. Water has a density of 1000 kg/m³ at standard conditions.' },
        { q: 'How do I convert units?', a: 'Use our unit converters for mass and volume before entering values, or convert your result manually.' },
        { q: 'What is specific gravity?', a: 'Specific gravity = density of substance / density of water (at 4°C). It is dimensionless. SG = ρ/1000 kg/m³.' },
        { q: 'Does density change with temperature?', a: 'Yes. Most materials expand when heated, decreasing density. Water is anomalous: maximum density at 4°C.' },
        { q: 'How do I find the density of an irregular object?', a: 'Measure mass, then use water displacement to find volume. ρ = m/V_displaced.' },
      ]}
      related={[
        { href: '/physics/pressure', label: 'Pressure Calculator' },
        { href: '/converters/volume', label: 'Volume Converter' },
        { href: '/converters/mass', label: 'Mass Converter' },
        { href: '/physics/energy', label: 'Energy & Work' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Density Calculator', description: 'Density, mass, volume solver (ρ = m/V) with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\physics\\density\\page.tsx', content);
console.log('Updated: physics/density/page.tsx');