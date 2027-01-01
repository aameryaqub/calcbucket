const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import PhysicsSolver from '@/components/calculators/PhysicsSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Acceleration Calculator - SUVAT Equations',
  description: 'Calculate acceleration, initial/final velocity, or time using SUVAT kinematics with step-by-step solutions. Free for US physics students.',
  alternates: { canonical: 'https://calcbucket.com/physics/acceleration' },
};

export default function AccelerationPage() {
  return (
    <CalcPageShell
      title="Acceleration & SUVAT Calculator"
      h1="Acceleration Calculator (SUVAT)"
      intro="Solve for acceleration (a), final velocity (v), initial velocity (u), or time (t) using kinematic equations with full derivations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Acceleration' }]}
      formulaBar={<KaTeXBlock latex="a = \\frac{v - u}{t}, \\quad v = u + at, \\quad v^2 = u^2 + 2as, \\quad s = ut + \\frac{1}{2}at^2" displayMode />}
      calculator={<PhysicsSolver calcType="acceleration" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">SUVAT Kinematics Equations</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">v = u + at</h3>
              <p className="text-on-surface/70">Final velocity</p>
              <p className="text-xs text-on-surface/60 mt-1">Omits displacement (s)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">s = ut + ½at²</h3>
              <p className="text-on-surface/70">Displacement</p>
              <p className="text-xs text-on-surface/60 mt-1">Omits final velocity (v)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">v² = u² + 2as</h3>
              <p className="text-on-surface/70">Velocity squared</p>
              <p className="text-xs text-on-surface/60 mt-1">Omits time (t)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">a = (v-u)/t</h3>
              <p className="text-on-surface/70">Acceleration</p>
              <p className="text-xs text-on-surface/60 mt-1">Definition of acceleration</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: Braking Distance</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Car at 25 m/s brakes at -5 m/s². Find stopping distance.</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>Known: u = 25 m/s, v = 0, a = -5 m/s²</li>
              <li>Unknown: s. Time t is unused.</li>
              <li>Use v² = u² + 2as (omits t)</li>
              <li>0 = 25² + 2(-5)s → 0 = 625 - 10s</li>
              <li>s = 62.5 m</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: s = 62.5 m (stopping time t = 5 s)</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What are SUVAT equations?', a: 'SUVAT refers to the five kinematic variables: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time). This solver covers the core relations.' },
        { q: 'What units should I use?', a: 'Velocities in m/s, time in seconds, acceleration in m/s².' },
        { q: 'Which equation should I use?', a: 'Identify which variable you do NOT have and do NOT need. Pick the equation that omits that variable.' },
        { q: 'What if acceleration is not constant?', a: 'These equations only apply for constant acceleration. For variable acceleration, use calculus: v = ∫a dt, s = ∫v dt.' },
        { q: 'Can I use this for free fall?', a: 'Yes. For free fall near Earth, use a = -9.81 m/s² (taking upward as positive).' },
      ]}
      related={[
        { href: '/physics/force', label: 'Force Calculator' },
        { href: '/physics/energy', label: 'Energy & Work' },
        { href: '/physics/density', label: 'Density Calculator' },
        { href: '/converters/speed', label: 'Speed Converter' },
      ]}
      relatedGuides={[
        'kinematics-equations-physics-cheat-sheet',
        'significant-figures-rounding-rules',
      ]}
      jsonLd={{ name: 'Acceleration Calculator (SUVAT)', description: 'Kinematics solver for constant acceleration with step-by-step solutions.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\physics\\acceleration\\page.tsx', content);
console.log('Updated: physics/acceleration/page.tsx');