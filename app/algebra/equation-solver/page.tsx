import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import EquationSolver from '@/components/calculators/EquationSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Equation Solver — Linear, Quadratic & Systems',
  description: 'Solve linear equations, quadratic equations, and 2×2 linear systems with step-by-step solutions. Free for US algebra students.',
  alternates: { canonical: 'https://calcbucket.com/algebra/equation-solver' },
  openGraph: {
    title: 'Equation Solver — CalcBucket',
    description: 'Solve ax + b = 0, ax² + bx + c = 0, and 2×2 systems with full steps.',
    url: 'https://calcbucket.com/algebra/equation-solver',
  },
};

export default function EquationSolverPage() {
  return (
    <CalcPageShell
      title="Equation Solver"
      h1="Simultaneous & Polynomial Equation Solver"
      intro="Solve linear equations (ax + b = 0), quadratic equations (ax² + bx + c = 0), and 2×2 linear systems with full analytical substitution steps."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Equation Solver' }]}
      formulaBar={<KaTeXBlock latex="ax + b = 0 \\quad | \\quad ax^2 + bx + c = 0 \\quad | \\quad \\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}" displayMode />}
      calculator={<EquationSolver />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Solution Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Linear Equations</h3>
              <p className="text-on-surface/70">ax + b = 0 → x = -b/a (a ≠ 0)</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Quadratic Equations</h3>
              <p className="text-on-surface/70">ax² + bx + c = 0 → x = (-b ± √(b²-4ac)) / 2a</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">2×2 Systems</h3>
              <p className="text-on-surface/70">Cramer's Rule: x = det(A₁)/det(A), y = det(A₂)/det(A)</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'What if a = 0 in a linear equation?', a: 'If a = 0 and b = 0, there are infinite solutions (0 = 0). If a = 0 and b ≠ 0, there is no solution (contradiction).' },
        { q: 'How does the quadratic solver handle complex roots?', a: 'When the discriminant (b² - 4ac) is negative, roots are displayed as a ± bi with exact values.' },
        { q: 'What happens if the 2×2 system has no unique solution?', a: 'If the determinant is zero, the system is either dependent (infinite solutions) or inconsistent (no solution).' },
      ]}
      related={[
        { href: '/quadratic', label: 'Quadratic Formula Analyzer' },
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/integrals', label: 'Integral Calculator' },
      ]}
      jsonLd={{
        name: 'Equation Solver',
        description: 'Solves linear, quadratic, and 2×2 simultaneous equations with step-by-step derivations.',
      }}
    />
  );
}