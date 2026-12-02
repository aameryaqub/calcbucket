import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import AdvancedMathSolver from '@/components/calculators/AdvancedMathSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Trigonometry Calculator — Sin, Cos, Tan in DEG & RAD',
  description: 'Calculate sin, cos, tan, sec, csc, and cot for any angle in degrees or radians. Free for US students and STEM professionals.',
  alternates: { canonical: 'https://calcbucket.com/trigonometry' },
};

export default function TrigPage() {
  return (
    <CalcPageShell
      title="Trigonometry Calculator" h1="Trigonometry Calculator"
      intro="Compute all six trig functions — sin, cos, tan, sec, csc, cot — for any angle in degrees or radians."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Trigonometry' }]}
      formulaBar={<KaTeXBlock latex="\sin\theta,\;\cos\theta,\;\tan\theta,\;\sec\theta,\;\csc\theta,\;\cot\theta" displayMode />}
      calculator={<AdvancedMathSolver mode="trig" />}
      faqs={[
        { q: 'What is the unit circle?', a: 'The unit circle defines trig values at standard angles (0°, 30°, 45°, 60°, 90°…). CalcBucket computes exact decimal values for any angle.' },
        { q: 'When is tan undefined?', a: 'tan θ is undefined when cos θ = 0, i.e. at 90°, 270°, etc. The result will show "undefined".' },
      ]}
      related={[{ href: '/quadratic', label: 'Quadratic Solver' }, { href: '/logarithm', label: 'Logarithm Calculator' }]}
    />
  );
}
