import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';
import MatrixCalculator from '@/components/calculators/MatrixCalculator';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

export const metadata: Metadata = {
  title: 'Matrix & Linear Algebra Calculator — Determinant, Inverse, RREF',
  description: 'Compute matrix determinants, inverses, Gaussian elimination (RREF), eigenvalues, and matrix operations. Supports up to 3×3 matrices. Free for US linear algebra students.',
  alternates: { canonical: 'https://calcbucket.com/matrix' },
  openGraph: {
    title: 'Matrix Calculator — CalcBucket',
    description: 'Matrix operations: determinant, inverse, RREF, eigenvalues, multiplication, addition, transpose.',
    url: 'https://calcbucket.com/matrix',
  },
};

export default function MatrixPage() {
  return (
    <CalcPageShell
      title="Matrix & Linear Algebra Calculator"
      h1="Matrix & Linear Algebra Calculator"
      intro="Perform matrix operations including determinant, inverse, RREF, eigenvalues (2×2), multiplication, addition, subtraction, and transpose. Enter matrices with rows on new lines, values separated by spaces."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Calculators', href: '/calculators' }, { label: 'Matrix' }]}
      formulaBar={<KaTeXBlock latex="\\det(A) \\quad | \\quad A^{-1} \\quad | \\quad \\text{RREF}(A) \\quad | \\quad \\lambda_1, \\lambda_2 \\quad | \\quad A \\times B" displayMode />}
      calculator={<MatrixCalculator />}
      theorySection={
        <section className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
          <h2 className="font-headline text-xl font-bold text-on-surface">Matrix Operations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Determinant</h3>
              <p className="text-on-surface/70">Scalar value encoding matrix properties. det(A) ≠ 0 ↔ invertible.</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Inverse</h3>
              <p className="text-on-surface/70">A⁻¹ such that A·A⁻¹ = I. Computed via Gauss-Jordan elimination.</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">RREF</h3>
              <p className="text-on-surface/70">Reduced Row Echelon Form via Gaussian elimination. Solves Ax = b.</p>
            </div>
            <div className="border border-outline-variant rounded-xl p-4 bg-surface-container-low">
              <h3 className="font-semibold text-on-surface mb-2">Eigenvalues (2×2)</h3>
              <p className="text-on-surface/70">λ solving det(A - λI) = 0. λ = (tr ± √(tr² - 4det))/2</p>
            </div>
          </div>
        </section>
      }
      faqs={[
        { q: 'What matrix sizes are supported?', a: 'Any m×n for RREF and transpose. Determinant, inverse, and eigenvalues require square matrices. Eigenvalues limited to 2×2.' },
        { q: 'How do I enter a matrix?', a: 'Rows on separate lines, values separated by spaces. Example: "1 2\n3 4" for a 2×2 matrix.' },
        { q: 'What if the matrix is singular?', a: 'If det(A) = 0, the inverse does not exist. The solver will indicate "Singular matrix".' },
      ]}
      related={[
        { href: '/algebra/equation-solver', label: 'Equation Solver' },
        { href: '/derivatives', label: 'Derivative Calculator' },
        { href: '/graphing', label: '2D Graphing Calculator' },
      ]}
      jsonLd={{
        name: 'Matrix & Linear Algebra Calculator',
        description: 'Determinant, inverse, RREF, eigenvalues, and matrix arithmetic with step-by-step Gaussian elimination.',
      }}
    />
  );
}