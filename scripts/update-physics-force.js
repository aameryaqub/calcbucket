const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Force Calculator - F = ma (Newton\\'s Second Law)',
  description: 'Calculate force, mass, or acceleration using F = ma with step-by-step solutions. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/force' },
};

export default function ForcePage() {
  return (
    <CalcPageShell
      title="Force Calculator (F = ma)"
      h1="Force Calculator - Newton's Second Law"
      intro="Solve for force, mass, or acceleration using Newton's Second Law: F = ma with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Force Calculator' }]}
      formulaBar={<KaTeXBlock latex="F = ma \\quad [\\text{Newtons} = \\text{kg} \\cdot \\text{m/s}^2]" displayMode />}
      calculator={<PhysicsSolver calcType="force" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Newton's Second Law</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">F = ma</h3>
              <p className="text-on-surface/70 font-mono">Force = mass × acceleration</p>
              <p className="text-xs text-on-surface/60 mt-1">1 N = 1 kg·m/s²</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Weight Force</h3>
              <p className="text-on-surface/70 font-mono">W = mg</p>
              <p className="text-xs text-on-surface/60 mt-1">g ≈ 9.81 m/s² on Earth</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Net Force</h3>
              <p className="text-on-surface/70 font-mono">F_net = ΣF = ma</p>
              <p className="text-xs text-on-surface/60 mt-1">Vector sum of all forces</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Accelerating a Car</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> A 1200 kg car accelerates from 0 to 20 m/s in 10 s. What net force is required?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Given: m = 1200 kg, u = 0, v = 20 m/s, t = 10 s</li>
              <li>Acceleration a = (v - u)/t = (20 - 0)/10 = 2 m/s²</li>
              <li>Force F = ma = 1200 × 2 = 2400 N</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: F = 2400 N (2.4 kN)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is Newton\\'s Second Law?', a: 'F = ma: a net force (F) on an object equals its mass (m) times its acceleration (a). The SI unit of force is the Newton (N = kg·m/s²).' },
        { q: 'What if acceleration is negative?', a: 'A negative acceleration (deceleration) means the force acts opposite to the direction of motion.' },
        { q: 'What is the difference between mass and weight?', a: 'Mass is the amount of matter (kg). Weight is the gravitational force (N = mg). On Earth, 1 kg weighs ~9.81 N.' },
        { q: 'Can I calculate weight from mass?', a: 'Yes. Weight W = m × g. For 70 kg person: W = 70 × 9.81 ≈ 687 N.' },
        { q: 'What if multiple forces act on an object?', a: 'Find the net force (vector sum) first, then use F_net = ma. Forces in opposite directions subtract.' },
      ]}
      related={[
        { href: '/physics/ohms-law', label: "Ohm's Law" },
        { href: '/physics/energy', label: 'Energy & Work' },
        { href: '/physics/acceleration', label: 'Acceleration Solver' },
        { href: '/physics/density', label: 'Density Calculator' },
      ]}
      relatedGuides={[
        'kinematics-equations-physics-cheat-sheet',
        'ohms-law-power-wheel-explained',
      ]}
      jsonLd={{ name: 'Force Calculator (F = ma)', description: 'Newton\\'s Second Law solver with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\physics\\force\\page.tsx', content);
console.log('Updated: physics/force/page.tsx');