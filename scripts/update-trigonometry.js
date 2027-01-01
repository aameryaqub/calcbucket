const fs = require('fs');

const content = `import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Trigonometry Calculator - Sin, Cos, Tan in DEG & RAD',
  description: 'Calculate sin, cos, tan, sec, csc, and cot for any angle in degrees or radians with step-by-step solutions. Free for US students and STEM professionals.',
  alternates: { canonical: 'https://calcbucket.com/trigonometry' },
};

export default function TrigPage() {
  return (
    <CalcPageShell
      title="Trigonometry Calculator"
      h1="Trigonometry Calculator"
      intro="Compute all six trig functions - sin, cos, tan, sec, csc, cot - for any angle in degrees or radians with exact values for special angles."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Trigonometry' }]}
      formulaBar={<KaTeXBlock latex="\\sin\\theta,\\;\\cos\\theta,\\;\\tan\\theta,\\;\\sec\\theta,\\;\\csc\\theta,\\;\\cot\\theta" displayMode />}
      calculator={<AdvancedMathSolver mode="trig" />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Trigonometric Functions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Primary Functions</h3>
              <p className="text-on-surface/70 font-mono">sin θ = opp/hyp</p>
              <p className="text-on-surface/70 font-mono">cos θ = adj/hyp</p>
              <p className="text-on-surface/70 font-mono">tan θ = opp/adj</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Reciprocal Functions</h3>
              <p className="text-on-surface/70 font-mono">csc θ = 1/sin θ = hyp/opp</p>
              <p className="text-on-surface/70 font-mono">sec θ = 1/cos θ = hyp/adj</p>
              <p className="text-on-surface/70 font-mono">cot θ = 1/tan θ = adj/opp</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Special Angles (DEG)</h3>
              <p className="text-on-surface/70">sin 30° = 1/2</p>
              <p className="text-on-surface/70">sin 45° = √2/2</p>
              <p className="text-on-surface/70">sin 60° = √3/2</p>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-4 space-y-3">
            <h3 className="font-semibold text-on-surface">Worked Example: tan 135°</h3>
            <p className="text-sm text-on-surface/80"><strong>Problem:</strong> Find tan 135°.</p>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-on-surface/75 bg-surface-container-low rounded-xl p-4">
              <li>135° is in Quadrant II (90° < 135° < 180°)</li>
              <li>Reference angle = 180° - 135° = 45°</li>
              <li>tan 45° = 1, but tan is negative in QII</li>
              <li>tan 135° = -1</li>
            </ol>
            <p className="text-sm font-mono font-bold text-secondary">Result: tan 135° = -1</p>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is the unit circle?', a: 'The unit circle defines trig values at standard angles (0°, 30°, 45°, 60°, 90°...). CalcBucket computes exact decimal values for any angle.' },
        { q: 'When is tan undefined?', a: 'tan θ is undefined when cos θ = 0, i.e. at 90°, 270°, etc. The result will show "undefined".' },
        { q: 'How do I convert degrees to radians?', a: 'radians = degrees × π/180. For example, 90° = π/2 rad, 180° = π rad.' },
        { q: 'What are the reciprocal functions?', a: 'csc = 1/sin, sec = 1/cos, cot = 1/tan. They are undefined when their denominators are zero.' },
        { q: 'How do I use the calculator in RAD mode?', a: 'Click the RAD button in the top nav bar. Enter angles in radians (e.g., π/4, 1.5708).' },
      ]}
      related={[
        { href: '/quadratic', label: 'Quadratic Solver' },
        { href: '/logarithm', label: 'Logarithm Calculator' },
        { href: '/exponents', label: 'Exponent Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      relatedGuides={[
        'degrees-vs-radians-scientific-calculator-guide',
        'complex-numbers-polar-rectangular-form',
      ]}
      jsonLd={{ name: 'Trigonometry Calculator', description: 'All six trig functions in DEG/RAD with exact values for special angles.' }}
    />
  );
}
`;

fs.writeFileSync('G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\app\\trigonometry\\page.tsx', content);
console.log('Updated: trigonometry/page.tsx');