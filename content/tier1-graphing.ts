/**
 * Tier 1 — Graphing Calculator (/graphing)
 */

import { CalculatorContent } from './tier1';

export const TIER1_GRAPHING: CalculatorContent = {
  slug: '/graphing',
  metaTitle: '2D Graphing Calculator — Interactive Function Plotter',
  metaDescription: 'Plot functions, find roots, extrema, and intersections. Interactive Cartesian coordinate grapher with real-time analysis. Free for math students.',
  h1: '2D Graphing Calculator',
  intro: 'Plot up to three functions simultaneously on an interactive Cartesian plane with pan, zoom, and trace hover. The engine samples each function 500 times across the visible window using the same Decimal.js arithmetic as the scientific calculator, so discontinuities (asymptotes, sqrt of negatives, division by zero) are detected and lines break automatically. Roots (x-intercepts) are found via bisection on sign changes and marked with colored dots. Adjust the view by dragging to pan or scrolling to zoom; a Reset View button restores the default −10 to 10 window. A live tooltip shows the exact function value at the cursor position.',
  workedExamples: [
    {
      title: 'Quadratic Roots',
      problem: 'f(x) = x² − 4',
      answer: 'Roots at x = −2 and x = 2',
      explanation: 'The function crosses the x-axis where x² − 4 = 0 → x = ±2. The plot shows a parabola opening upward with vertex at (0, −4).'
    },
    {
      title: 'Sine Wave Intersection',
      problem: 'f(x) = sin(x), find where sin(x) = 0.5',
      answer: 'x = π/6 + 2πk and x = 5π/6 + 2πk (k ∈ ℤ)',
      explanation: 'sin(x) = 0.5 at x = 30° (π/6) and 150° (5π/6) within each period. The graph marks these intersections automatically.'
    }
  ],
  faqs: [
    { q: 'How many functions can I plot at once?', a: 'Up to three functions (f, g, h) each with a distinct color. Toggle visibility per function.' },
    { q: 'What happens at asymptotes like tan(x)?', a: 'The sampling detects undefined points (division by zero) and breaks the line, so vertical asymptotes appear as gaps rather than connected lines.' },
    { q: 'Can I export the graph as an image?', a: 'Right-click the canvas and select "Save image as…" to download a PNG of the current view.' }
  ],
  relatedSlugs: ['/derivatives', '/integrals', '/quadratic']
};