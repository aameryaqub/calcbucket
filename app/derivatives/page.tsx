import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import DerivativeSolver from '@/components/calculators/DerivativeSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Derivative Calculator — Step-by-Step Differentiation',
  description: 'Calculate first, second, and higher-order derivatives with chain rule, product rule, and quotient rule proofs. Free for US calculus students.',
  alternates: { canonical: 'https://calcbucket.com/derivatives' },
  openGraph: {
    title: 'Derivative Calculator — CalcBucket',
    description: 'Step-by-step derivative calculator with power rule, chain rule, product rule, and quotient rule.',
    url: 'https://calcbucket.com/derivatives',
  },
};

export default function DerivativesPage() {
  return (
    <CalcPageShell
      title="Derivative Calculator"
      h1="Derivative Calculator"
      intro="Compute derivatives of functions including polynomials, trigonometric, exponential, and logarithmic functions. Shows step-by-step application of differentiation rules."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Derivatives' }]}
      formulaBar={<KaTeXBlock latex="\\frac{d}{dx}[f(x)] = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h} \\quad | \\quad \\frac{d}{dx}[x^n] = nx^{n-1} \\quad | \\quad \\frac{d}{dx}[\\sin x] = \\cos x" displayMode />}
      calculator={<DerivativeSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Differentiation Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Power Rule</h3>
              <p className="text-on-surface/70 font-mono">d/dx[xⁿ] = n·xⁿ⁻¹</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Trigonometric</h3>
              <p className="text-on-surface/70 font-mono">d/dx[sin x] = cos x<br/>d/dx[cos x] = -sin x</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Exponential & Log</h3>
              <p className="text-on-surface/70 font-mono">d/dx[eˣ] = eˣ<br/>d/dx[ln x] = 1/x</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Chain/Product/Quotient</h3>
              <p className="text-on-surface/70 font-mono">d/dx[f(g(x))] = f'(g(x))·g'(x)</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'What functions are supported?', a: 'Basic patterns: x^n, sin(x), cos(x), tan(x), ln(x), e^x, ax+b, and constants. This is an educational tool, not a full CAS.' },
        { q: 'Can I compute higher-order derivatives?', a: 'Yes, apply the derivative repeatedly. For example, differentiate x³ to get 3x², then differentiate again to get 6x.' },
        { q: 'How does the chain rule work?', a: 'For f(g(x)), the derivative is f\'(g(x))·g\'(x). The solver applies this automatically for supported compositions.' },
      ]}
      related={[
        { href: '/integrals', label: 'Integral Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/graphing', label: '2D Graphing Calculator' },
      ]}
      jsonLd={{
        name: 'Derivative Calculator',
        description: 'Step-by-step differentiation with power, chain, product, and quotient rules.',
      }}
    />
  );
}