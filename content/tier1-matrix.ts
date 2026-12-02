/**
 * Tier 1 — Matrix Calculator (/matrix)
 */

import { CalculatorContent } from './tier1';

export const TIER1_MATRIX: CalculatorContent = {
  slug: '/matrix',
  metaTitle: 'Matrix & Linear Algebra Calculator — Det, Inv, RREF, Eigen',
  metaDescription: 'Compute matrix determinants, inverses, Gaussian elimination, eigenvalues, and RREF echelon forms. Free matrix calculator with step-by-step.',
  h1: 'Matrix & Linear Algebra Calculator',
  intro: 'Enter matrices up to 5×5 with rows on new lines and values separated by spaces. Choose from eight operations: Determinant, Inverse, RREF (Gaussian elimination), Eigenvalues (2×2), Multiply A×B, Add A+B, Subtract A−B, and Transpose. The engine uses Decimal.js for exact arithmetic, so determinants and inverses avoid floating-point drift. Results show the output matrix with formatted decimals and exact fractions where applicable. Eigenvalue computation solves the characteristic polynomial analytically for 2×2 matrices.',
  workedExamples: [
    {
      title: '2×2 Determinant and Inverse',
      problem: 'A = [[2, 1], [1, 2]]',
      answer: 'det(A) = 3; A⁻¹ = [[0.6667, -0.3333], [-0.3333, 0.6667]]',
      explanation: 'det = 2×2 − 1×1 = 3. Inverse = (1/3)[[2, -1], [-1, 2]].'
    },
    {
      title: '3×3 RREF and System Solution',
      problem: 'Augmented [[1,2,3|6],[2,3,1|6],[3,1,2|6]]',
      answer: 'RREF = Identity; Solution x=y=z=1',
      explanation: 'Gaussian elimination reduces the augmented matrix to [I|1,1,1], so x = y = z = 1.'
    }
  ],
  faqs: [
    { q: 'What is the maximum matrix size?', a: 'Up to 5×5 for general operations. Eigenvalues are limited to 2×2 matrices for analytical solutions.' },
    { q: 'How do I enter a matrix?', a: 'Each row on a new line, values separated by spaces (e.g., "1 2\n3 4" for a 2×2 matrix).' },
    { q: 'Can I multiply two matrices?', a: 'Yes — enter both A and B, select "A × B", and the calculator checks dimension compatibility (A cols must equal B rows).' }
  ],
  relatedSlugs: ['/algebra/equation-solver', '/quadratic', '/statistics']
};