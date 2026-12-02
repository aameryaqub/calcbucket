import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import IntegralSolver from '@/components/calculators/IntegralSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Integral Calculator — Definite & Indefinite Integration',
  description: 'Evaluate indefinite integrals (antiderivatives) and definite integrals using power rule, substitution, and fundamental theorem of calculus. Step-by-step solutions.',
  alternates: { canonical: 'https://calcbucket.com/integrals' },
  openGraph: {
    title: 'Integral Calculator — CalcBucket',
    description: 'Step-by-step integral calculator for polynomials, trig, exponential, and rational functions.',
    url: 'https://calcbucket.com/integrals',
  },
};

export default function IntegralsPage() {
  return (
    <CalcPageShell
      title="Integral Calculator"
      h1="Definite & Indefinite Integral Calculator"
      intro="Compute antiderivatives with +C and definite integrals using the Fundamental Theorem of Calculus. Supports power rule, trigonometric, exponential, and logarithmic integrals."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Integrals' }]}
      formulaBar={<KaTeXBlock latex="\\int f(x)\\, dx = F(x) + C \\quad | \\quad \\int_a^b f(x)\\, dx = F(b) - F(a) \\quad | \\quad \\int x^n dx = \\frac{x^{n+1}}{n+1} + C\\ (n\\neq -1)" displayMode />}
      calculator={<IntegralSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Integration Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Power Rule</h3>
              <p className="text-on-surface/70 font-mono">∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ -1)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Logarithmic</h3>
              <p className="text-on-surface/70 font-mono">∫ 1/x dx = ln|x| + C</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Exponential</h3>
              <p className="text-on-surface/70 font-mono">∫ eˣ dx = eˣ + C<br/>∫ aˣ dx = aˣ/ln(a) + C</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Trigonometric</h3>
              <p className="text-on-surface/70 font-mono">∫ sin x dx = -cos x + C<br/>∫ cos x dx = sin x + C</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'What is the difference between definite and indefinite integrals?', a: 'Indefinite integrals find the antiderivative family F(x) + C. Definite integrals compute the net area F(b) - F(a) between bounds.' },
        { q: 'Why is there a + C for indefinite integrals?', a: 'The derivative of any constant is 0, so the antiderivative is a family of functions differing by a constant.' },
        { q: 'Can this solve integrals with substitution?', a: 'This tool handles basic patterns directly. For u-substitution, rewrite the integrand in terms of the basic forms shown.' },
      ]}
      related={[
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/graphing', label: '2D Graphing Calculator' },
      ]}
      jsonLd={{
        name: 'Integral Calculator',
        description: 'Definite and indefinite integration with step-by-step solutions using power, trig, exp, and log rules.',
      }}
    />
  );
}