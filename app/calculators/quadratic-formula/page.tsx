import type { Metadata } from 'next';
import QuadraticSolver from '@/components/calculators/QuadraticSolver';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Quadratic Formula Calculator with Steps',
  'Solve ax² + bx + c = 0 with step-by-step solutions, exact radical surds, complex roots, discriminant analysis, and parabola vertex coordinates.',
  '/calculators/quadratic-formula'
);

export default function CalculatorsQuadraticFormulaPage() {
  return (
    <CalcPageShell
      title="Quadratic Formula Calculator"
      h1="Quadratic Formula Calculator"
      intro="Solve ax² + bx + c = 0 with full step-by-step derivation, discriminant classification, complex roots, and parabola vertex coordinates."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'All Calculators', href: '/calculators' },
        { label: 'Quadratic Formula' },
      ]}
      formulaBar={
        <div className="flex items-center justify-center">
          <KaTeXBlock math="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}, \quad \Delta = b^2 - 4ac" />
        </div>
      }
      calculator={<QuadraticSolver />}
      aeo={{
        definition:
          'The quadratic formula solves any second-degree polynomial equation ax² + bx + c = 0 (with a ≠ 0) for its exact real or complex conjugate roots, while the discriminant Δ = b² − 4ac classifies root count and parabola vertex coordinates.',
        formulaLatex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\quad \\Delta = b^2 - 4ac',
        formulaText: 'x = (-b ± sqrt(b^2 - 4ac)) / (2a)',
        steps: [
          'Enter real coefficients a (non-zero), b, and c from ax² + bx + c = 0.',
          'Compute the discriminant Δ = b² − 4ac to determine real vs. complex roots.',
          'Read exact radical/decimal roots, vertex (h, k), and step-by-step derivation.',
        ],
      }}
      faqs={[
        {
          q: 'What does the discriminant b² − 4ac tell us?',
          a: 'When Δ > 0 there are two distinct real roots; when Δ = 0 there is one repeated real root; when Δ < 0 there are two complex conjugate roots.',
        },
        {
          q: 'Can this solver handle complex roots?',
          a: 'Yes. When the discriminant is negative, the solver computes exact a ± bi complex conjugate roots.',
        },
      ]}
      related={[
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/graphing', label: '2D Graphing Calculator' },
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/calculators', label: 'All Calculators' },
      ]}
      relatedGuides={['how-to-find-the-discriminant-step-by-step']}
      jsonLd={{
        name: 'Quadratic Formula Calculator',
        url: 'https://calcbucket.com/calculators/quadratic-formula',
      }}
    />
  );
}
