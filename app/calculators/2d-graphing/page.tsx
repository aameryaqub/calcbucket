import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';
import GraphingCalculator from '@/components/calculators/GraphingCalculator';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = calcPageMetadata(
  '2D Graphing Calculator — Interactive Function Plotter',
  'Plot multiple functions on an interactive Cartesian plane, find roots, detect local extrema, and compute curve intersections with zero layout shift.',
  '/graphing'
);

export default function GraphingCalculatorRoutePage() {
  return (
    <CalcPageShell
      title="2D Graphing Calculator"
      h1="2D Graphing Calculator"
      intro="Plot multiple functions on an interactive Cartesian plane. Automatically find roots (x-intercepts), local extrema, and intersections between curves."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: '2D Graphing' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="y = f(x) \quad | \quad \text{Roots: } f(x) = 0 \quad | \quad \text{Extrema: } f'(x) = 0" />
        </div>
      }
      calculator={<GraphingCalculator />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Graph Analysis Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Root Finding</h3>
              <p className="text-on-surface/70">Detects where f(x) = 0 using sign-change bisection.</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Extrema Detection</h3>
              <p className="text-on-surface/70">Identifies local maxima and minima via derivative sign changes.</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Curve Intersections</h3>
              <p className="text-on-surface/70">Locates points where plotted curves satisfy f₁(x) = f₂(x).</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        {
          q: 'How many functions can I plot at once?',
          a: 'You can plot up to 5 functions simultaneously, each color-coded for clarity.',
        },
        {
          q: 'Which mathematical functions are supported?',
          a: 'Polynomials (x^2, x^3), trig (sin, cos, tan), log/ln, exp, sqrt, abs, and algebraic combinations.',
        },
      ]}
      related={[
        { href: '/quadratic', label: 'Quadratic Formula' },
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/integrals', label: 'Integral Calculator' },
        { href: '/', label: 'Scientific Calculator' },
      ]}
      relatedGuides={['degrees-vs-radians-scientific-calculator-guide']}
      jsonLd={{
        name: '2D Graphing Calculator',
        url: 'https://calcbucket.com/graphing',
        description: 'Interactive function plotter with root, extrema, and intersection analysis.',
      }}
    />
  );
}
