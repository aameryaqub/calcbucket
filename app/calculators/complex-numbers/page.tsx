import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';
import ComplexNumberSolver from '@/components/calculators/ComplexNumberSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = calcPageMetadata(
  'Complex Number Calculator — Rectangular & Polar Forms',
  'Perform complex arithmetic, modulus, argument, conjugate, and convert between rectangular (a+bi), polar, and Euler exponential forms.',
  '/complex-calculator'
);

export default function ComplexNumbersRoutePage() {
  return (
    <CalcPageShell
      title="Complex Number Calculator"
      h1="Complex Number Calculator"
      intro="Calculate with complex numbers in rectangular (a+bi) or polar (r∠θ) form. Supports arithmetic, modulus, argument, and conjugate operations."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Complex Numbers' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="z = a + bi = r e^{i\theta} \quad | \quad r = \sqrt{a^2 + b^2} \quad | \quad \theta = \arctan(b/a)" />
        </div>
      }
      calculator={<ComplexNumberSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Complex Number Reference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Rectangular Form</h3>
              <p className="text-on-surface/70">z = a + bi where a = Re(z) and b = Im(z).</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Polar &amp; Exponential Form</h3>
              <p className="text-on-surface/70">z = r(cos θ + i sin θ) = r e^(iθ).</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        {
          q: 'How do I enter a complex number?',
          a: 'Use the standard form a+bi (e.g., 3+4i, -2i, or 5).',
        },
        {
          q: 'What is the modulus |z|?',
          a: 'The modulus |z| = √(a² + b²) is the distance from the origin to the complex number in the Argand plane.',
        },
      ]}
      related={[
        { href: '/quadratic', label: 'Quadratic Formula' },
        { href: '/', label: 'Scientific Calculator' },
        { href: '/graphing', label: '2D Graphing Calculator' },
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
      ]}
      jsonLd={{
        name: 'Complex Number Calculator',
        url: 'https://calcbucket.com/complex-calculator',
        description: 'Complex arithmetic, polar/rectangular conversion, modulus, argument, and conjugate.',
      }}
    />
  );
}
