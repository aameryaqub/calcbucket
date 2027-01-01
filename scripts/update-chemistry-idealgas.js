const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ChemistrySolver from '@/components/calculators/ChemistrySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Ideal Gas Law Calculator - PV = nRT',
  description: 'Solve for pressure, volume, moles, or temperature using the ideal gas law PV = nRT with step-by-step solutions. Free for US chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/chemistry/ideal-gas-law' },
};

export default function IdealGasPage() {
  return (
    <CalcPageShell
      title="Ideal Gas Law Calculator"
      h1="Ideal Gas Law Calculator (PV = nRT)"
      intro="Solve for any variable in PV = nRT. Uses R = 0.082057 L·atm/mol·K with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Ideal Gas Law' }]}
      formulaBar={<KaTeXBlock latex="PV = nRT, \\quad R = 0.082057 \\;\\text{L·atm/mol·K}" displayMode />}
      calculator={<ChemistrySolver mode="ideal-gas" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Ideal Gas Law</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Pressure (P)</h3>
              <p className="text-on-surface/70 font-mono">P = nRT/V</p>
              <p className="text-xs text-on-surface/60 mt-1">atm</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Volume (V)</h3>
              <p className="text-on-surface/70 font-mono">V = nRT/P</p>
              <p className="text-xs text-on-surface/60 mt-1">L</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Moles (n)</h3>
              <p className="text-on-surface/70 font-mono">n = PV/RT</p>
              <p className="text-xs text-on-surface/60 mt-1">mol</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Temperature (T)</h3>
              <p className="text-on-surface/70 font-mono">T = PV/nR</p>
              <p className="text-xs text-on-surface/60 mt-1">K</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Gas Volume at STP</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> What volume does 2 moles of ideal gas occupy at STP (0°C, 1 atm)?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Given: n = 2 mol, P = 1 atm, T = 273.15 K</li>
              <li>V = nRT/P = 2 × 0.082057 × 273.15 / 1</li>
              <li>V = 44.82 L</li>
              <li>At STP, 1 mol = 22.414 L, so 2 mol = 44.828 L ✓</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: V = 44.8 L</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is R (gas constant)?', a: 'R = 8.314 J/(mol·K) or 0.082057 L·atm/(mol·K). This calculator uses the L·atm version for practical chemistry calculations.' },
        { q: 'What are STP conditions?', a: 'At STP (Standard Temperature and Pressure): T = 273.15 K (0°C), P = 1 atm. 1 mole of ideal gas occupies 22.414 L.' },
        { q: 'When does the ideal gas law fail?', a: 'At high pressures and low temperatures, real gases deviate. Use van der Waals equation for non-ideal behavior.' },
        { q: 'What units must I use?', a: 'With R = 0.082057: P in atm, V in L, n in mol, T in K. Convert all inputs to these units first.' },
        { q: 'Can I use this for gas mixtures?', a: 'Yes. For mixtures, n = total moles of all gases. Partial pressures: P_i = x_i × P_total.' },
      ]}
      related={[
        { href: '/chemistry/molarity', label: 'Molarity Calculator' },
        { href: '/converters/temperature', label: 'Temperature Converter' },
        { href: '/converters/volume', label: 'Volume Converter' },
        { href: '/physics/pressure', label: 'Pressure Calculator' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Ideal Gas Law Calculator', description: 'PV = nRT solver with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\chemistry\\ideal-gas-law\\page.tsx', content);
console.log('Updated: chemistry/ideal-gas-law/page.tsx');