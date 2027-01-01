const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Energy & Work Calculator - W = Fd·cos(θ)',
  description: 'Calculate work, force, or distance using W = Fd·cos(θ) with step-by-step solutions. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/energy' },
};

export default function EnergyPage() {
  return (
    <CalcPageShell
      title="Energy & Work Calculator"
      h1="Energy & Work Calculator"
      intro="Calculate mechanical work (W = Fd·cosθ), kinetic energy (½mv²), potential energy (mgh), or solve for force/distance given work with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Energy & Work' }]}
      formulaBar={<KaTeXBlock latex="W = Fd\\cos\\theta \\quad E_k = \\frac{1}{2}mv^2 \\quad E_p = mgh \\quad [\\text{Joules}]" displayMode />}
      calculator={<PhysicsSolver calcType="energy" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Work & Energy</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Work</h3>
              <p className="text-on-surface/70 font-mono">W = Fd cos θ</p>
              <p className="text-xs text-on-surface/60 mt-1">J = N·m</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Kinetic Energy</h3>
              <p className="text-on-surface/70 font-mono">E_k = ½mv²</p>
              <p className="text-xs text-on-surface/60 mt-1">Energy of motion</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Potential Energy</h3>
              <p className="text-on-surface/70 font-mono">E_p = mgh</p>
              <p className="text-xs text-on-surface/60 mt-1">Energy of position</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Work-Energy Theorem</h3>
              <p className="text-on-surface/70 font-mono">W_net = ΔE_k</p>
              <p className="text-xs text-on-surface/60 mt-1">Net work = change in KE</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Lifting a Mass</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> How much work to lift a 50 kg object 10 m vertically?</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Force = weight = mg = 50 × 9.81 = 490.5 N</li>
              <li>Displacement = 10 m, θ = 0° (force and displacement aligned)</li>
              <li>W = Fd cos 0° = 490.5 × 10 × 1 = 4905 J</li>
              <li>Same as potential energy gained: mgh = 50 × 9.81 × 10 = 4905 J</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: W = 4905 J (4.905 kJ)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is mechanical work?', a: 'Work equals the component of force along the displacement times distance. When θ=0°, W = Fd.' },
        { q: 'What units are used?', a: 'Force in Newtons, distance in meters, angle in degrees. Result is in Joules (J = N·m).' },
        { q: 'What is the work-energy theorem?', a: 'The net work done on an object equals its change in kinetic energy: W_net = ΔE_k = ½mv_f² - ½mv_i².' },
        { q: 'Can work be negative?', a: 'Yes. Negative work occurs when force opposes displacement (θ > 90°). E.g., friction does negative work.' },
        { q: 'What is the difference between work and energy?', a: 'Work is energy transfer. Energy is the capacity to do work. Work changes energy.' },
      ]}
      related={[
        { href: '/physics/force', label: 'Force Calculator' },
        { href: '/physics/acceleration', label: 'Acceleration Solver' },
        { href: '/physics/density', label: 'Density Calculator' },
        { href: '/converters/mass', label: 'Mass Converter' },
      ]}
      relatedGuides={[
        'kinematics-equations-physics-cheat-sheet',
        'significant-figures-rounding-rules',
      ]}
      jsonLd={{ name: 'Energy & Work Calculator', description: 'Work, kinetic energy, potential energy solver with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\physics\\energy\\page.tsx', content);
console.log('Updated: physics/energy/page.tsx');