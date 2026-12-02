import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import ComplexNumberSolver from '@/components/calculators/ComplexNumberSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Complex Number Calculator — Rectangular & Polar Forms',
  description: 'Perform complex arithmetic, conversions, and polar form calculations. Supports a+bi, polar, and exponential forms. Free for US engineering students.',
  alternates: { canonical: 'https://calcbucket.com/complex-calculator' },
  openGraph: {
    title: 'Complex Number Calculator — CalcBucket',
    description: 'Add, subtract, multiply, divide complex numbers. Convert between rectangular and polar forms.',
    url: 'https://calcbucket.com/complex-calculator',
  },
};

export default function ComplexCalculatorPage() {
  return (
    <CalcPageShell
      title="Complex Number Calculator"
      h1="Complex Number Calculator"
      intro="Calculate with complex numbers in rectangular (a+bi) or polar (r∠θ) form. Supports arithmetic, modulus, argument, and conjugate operations."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Complex Numbers' }]}
      formulaBar={<KaTeXBlock latex="z = a + bi = r e^{i\\theta} \\quad | \\quad r = \\sqrt{a^2 + b^2} \\quad | \\quad \\theta = \\arctan(b/a)" displayMode />}
      calculator={<ComplexNumberSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Complex Number Reference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Rectangular Form</h3>
              <p className="text-on-surface/70">z = a + bi where a = Re(z), b = Im(z)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Polar Form</h3>
              <p className="text-on-surface/70">{"z = r(cos θ + i sin θ) = r e^{iθ}"}</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Euler's Formula</h3>
              <p className="text-on-surface/70">{"e^{iθ} = cos θ + i sin θ"}</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Conjugate</h3>
              <p className="text-on-surface/70">{"\\bar{z} = a - bi, reflects across real axis"}</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'How do I enter a complex number?', a: 'Use the form a+bi (e.g., 3+4i, -2i, 5). The parser accepts a, bi, a+bi, and a-bi formats.' },
        { q: 'What is the modulus of a complex number?', a: 'The modulus |z| = √(a² + b²) is the distance from the origin in the complex plane.' },
        { q: 'What is the argument?', a: 'The argument arg(z) = arctan(b/a) is the angle from the positive real axis, in radians or degrees.' },
      ]}
      related={[
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/graphing', label: '2D Graphing Calculator' },
      ]}
      jsonLd={{
        name: 'Complex Number Calculator',
        description: 'Complex arithmetic, polar/rectangular conversion, modulus, argument, and conjugate.',
      }}
    />
  );
}