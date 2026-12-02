import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import GraphingCalculator from '@/components/calculators/GraphingCalculator';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: '2D Graphing Calculator — Interactive Function Plotter',
  description: 'Plot functions, find roots, extrema, and intersections. Interactive Cartesian coordinate grapher with real-time analysis. Free for US math students.',
  alternates: { canonical: 'https://calcbucket.com/graphing' },
  openGraph: {
    title: '2D Graphing Calculator — CalcBucket',
    description: 'Interactive function plotter with root finding, critical point detection, and intersection analysis.',
    url: 'https://calcbucket.com/graphing',
  },
};

export default function GraphingPage() {
  return (
    <CalcPageShell
      title="2D Graphing Calculator"
      h1="2D Graphing Calculator"
      intro="Plot multiple functions on an interactive Cartesian plane. Automatically find roots (x-intercepts), local extrema, and intersections between curves."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Graphing' }]}
      formulaBar={<KaTeXBlock latex="y = f(x) \\quad | \\quad \\text{Roots: } f(x) = 0 \\quad | \\quad \\text{Extrema: } f'(x) = 0 \\quad | \\quad \\text{Intersections: } f_1(x) = f_2(x)" displayMode />}
      calculator={<GraphingCalculator />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Graph Analysis Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Root Finding</h3>
              <p className="text-on-surface/70">Detects where f(x) = 0 using sign-change method</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Extrema Detection</h3>
              <p className="text-on-surface/70">Finds local maxima/minima via derivative sign changes</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Intersections</h3>
              <p className="text-on-surface/70">Finds where two curves cross (f₁(x) = f₂(x))</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'How many functions can I plot?', a: 'Up to 5 functions simultaneously, each with a different color.' },
        { q: 'What functions are supported?', a: 'Polynomials (x^2, x^3), trig (sin, cos, tan), log/ln, exp, sqrt, abs, and combinations like 2*x + 1.' },
        { q: 'How accurate are the root findings?', a: 'Roots are found numerically to ~6 decimal places using the bisection method on sign changes.' },
      ]}
      related={[
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/integrals', label: 'Integral Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      jsonLd={{
        name: '2D Graphing Calculator',
        description: 'Interactive function plotter with real-time root, extrema, and intersection detection.',
      }}
    />
  );
}