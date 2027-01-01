const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ChemistrySolver from '@/components/calculators/ChemistrySolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Molarity & Concentration Calculator - M = n/V',
  description: 'Calculate molarity, moles of solute, or volume of solution with step-by-step solutions. Free for US chemistry students.',
  alternates: { canonical: 'https://calcbucket.com/chemistry/molarity' },
};

export default function MolarityPage() {
  return (
    <CalcPageShell
      title="Molarity & Concentration Calculator"
      h1="Molarity Calculator (M = n/V)"
      intro="Solve for molarity (M), moles of solute (n), or volume of solution (V) using the molarity equation with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Molarity' }]}
      formulaBar={<KaTeXBlock latex="M = \\frac{n}{V} \\quad [\\text{mol/L}]" displayMode />}
      calculator={<ChemistrySolver mode="molarity" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Molarity & Concentration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Molarity (M)</h3>
              <p className="text-on-surface/70 font-mono">M = n/V</p>
              <p className="text-xs text-on-surface/60 mt-1">mol/L</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Moles (n)</h3>
              <p className="text-on-surface/70 font-mono">n = MV</p>
              <p className="text-xs text-on-surface/60 mt-1">mol</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Volume (V)</h3>
              <p className="text-on-surface/70 font-mono">V = n/M</p>
              <p className="text-xs text-on-surface/60 mt-1">L</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Preparing a Solution</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> How many moles of NaCl needed for 500 mL of 0.1 M solution?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Given: M = 0.1 mol/L, V = 500 mL = 0.5 L</li>
              <li>n = M × V = 0.1 × 0.5</li>
              <li>n = 0.05 mol NaCl</li>
              <li>Mass = 0.05 mol × 58.44 g/mol = 2.922 g</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: 0.05 mol NaCl (2.92 g)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is molarity?', a: 'Molarity (M) is the number of moles of solute dissolved in one liter of solution. 1 M NaCl = 1 mol NaCl per liter.' },
        { q: 'How do I convert mL to L?', a: 'Divide by 1000. For example, 250 mL = 0.25 L. Enter volumes in liters.' },
        { q: 'What is the difference between molarity and molality?', a: 'Molarity = moles solute / liters SOLUTION. Molality = moles solute / kg SOLVENT. M varies with temperature; m does not.' },
        { q: 'How do I calculate mass from molarity?', a: 'mass = M × V × molar_mass. For 0.5 L of 2 M NaCl: mass = 2 × 0.5 × 58.44 = 58.44 g.' },
        { q: 'Can molarity exceed 1 M?', a: 'Yes. Concentrated HCl is ~12 M. Saturated NaCl is ~6 M. Limited by solubility.' },
      ]}
      related={[
        { href: '/chemistry/ideal-gas-law', label: 'Ideal Gas Law' },
        { href: '/converters/volume', label: 'Volume Converter' },
        { href: '/converters/mass', label: 'Mass Converter' },
        { href: '/physics/density', label: 'Density Calculator' },
      ]}
      relatedGuides={[
        'significant-figures-rounding-rules',
        'degrees-vs-radians-scientific-calculator-guide',
      ]}
      jsonLd={{ name: 'Molarity Calculator', description: 'Molarity, moles, volume solver (M = n/V) with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\chemistry\\molarity\\page.tsx', content);
console.log('Updated: chemistry/molarity/page.tsx');