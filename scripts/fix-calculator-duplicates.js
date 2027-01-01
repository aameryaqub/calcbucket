const fs = require('fs');
const path = require('path');

const pages = [
  {
    file: 'app/calculators/scientific-calculator/page.tsx',
    canonicalUrl: '/',
    canonicalJsonLdUrl: 'https://calcbucket.com',
    title: 'Scientific Calculator Online (32-Digit Precision)',
    description: 'Free online scientific calculator with 32-digit Decimal.js precision, exact radical trig forms, DEG/RAD modes, PEMDAS evaluation, and zero layout shift.',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'All Calculators', href: '/calculators' }, { label: 'Scientific Calculator' }],
    related: [
      { href: '/quadratic', label: 'Quadratic Formula' },
      { href: '/graphing', label: '2D Graphing Calculator' },
      { href: '/complex-calculator', label: 'Complex Numbers' },
      { href: '/physics/ohms-law', label: "Ohm's Law" },
    ],
  },
  {
    file: 'app/calculators/quadratic-formula/page.tsx',
    canonicalUrl: '/quadratic',
    canonicalJsonLdUrl: 'https://calcbucket.com/quadratic',
    title: 'Quadratic Formula Calculator with Steps',
    description: 'Solve ax² + bx + c = 0 with step-by-step solutions, exact radical surds, complex roots, discriminant analysis, and parabola vertex coordinates.',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'All Calculators', href: '/calculators' }, { label: 'Quadratic Formula' }],
    related: [
      { href: '/algebra/equation-solver', label: 'Equation Solver' },
      { href: '/graphing', label: '2D Graphing Calculator' },
      { href: '/derivatives', label: 'Derivative Calculator' },
      { href: '/calculators', label: 'All Calculators' },
    ],
  },
  {
    file: 'app/calculators/2d-graphing/page.tsx',
    canonicalUrl: '/graphing',
    canonicalJsonLdUrl: 'https://calcbucket.com/graphing',
    title: '2D Graphing Calculator — Interactive Function Plotter',
    description: 'Plot multiple functions on an interactive Cartesian plane, find roots, detect local extrema, and compute curve intersections with zero layout shift.',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'All Calculators', href: '/calculators' }, { label: '2D Graphing' }],
    related: [
      { href: '/quadratic', label: 'Quadratic Formula' },
      { href: '/derivatives', label: 'Derivative Calculator' },
      { href: '/integrals', label: 'Integral Calculator' },
      { href: '/', label: 'Scientific Calculator' },
    ],
  },
  {
    file: 'app/calculators/complex-numbers/page.tsx',
    canonicalUrl: '/complex-calculator',
    canonicalJsonLdUrl: 'https://calcbucket.com/complex-calculator',
    title: 'Complex Number Calculator — Rectangular & Polar Forms',
    description: 'Perform complex arithmetic, modulus, argument, conjugate, and convert between rectangular (a+bi), polar, and Euler exponential forms.',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'All Calculators', href: '/calculators' }, { label: 'Complex Numbers' }],
    related: [
      { href: '/quadratic', label: 'Quadratic Formula' },
      { href: '/', label: 'Scientific Calculator' },
      { href: '/graphing', label: '2D Graphing Calculator' },
      { href: '/algebra/equation-solver', label: 'Equation Solver' },
    ],
  },
  {
    file: 'app/calculators/ohms-law/page.tsx',
    canonicalUrl: '/physics/ohms-law',
    canonicalJsonLdUrl: 'https://calcbucket.com/physics/ohms-law',
    title: "Ohm's Law & Circuit Power Calculator (V=IR)",
    description: "Calculate Voltage (V), Current (I), Resistance (R), and Power (P) using Ohm's Law and Joule's Law with instant step-by-step circuit derivations.",
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'All Calculators', href: '/calculators' }, { label: 'Physics', href: '/physics' }, { label: "Ohm's Law" }],
    related: [
      { href: '/physics/force', label: 'Force Calculator' },
      { href: '/physics/energy', label: 'Energy Calculator' },
      { href: '/physics/pressure', label: 'Pressure Calculator' },
      { href: '/physics', label: 'Physics Hub' },
    ],
  },
];

pages.forEach(page => {
  const fullPath = `G:\\Antigravity Download\\Antigravity Projects\\calcbucket.com\\${page.file}`;
  let content = fs.readFileSync(fullPath, 'utf8');

  // Replace the canonical URL in metadata (calcPageMetadata third arg)
  content = content.replace(
    /calcPageMetadata\([\s\S]*?,\s*[\s\S]*?,\s*['"](\/calculators\/[^'"]+)['"]\s*\)/,
    `calcPageMetadata(\n  '${page.title}',\n  '${page.description}',\n  '${page.canonicalUrl}'\n)`
  );

  // Replace jsonLd url
  content = content.replace(
    /url:\s*['"]https:\/\/calcbucket\.com\/calculators\/[^'"]+['"]/,
    `url: '${page.canonicalJsonLdUrl}'`
  );

  // Replace related links - replace /calculators/quadratic-formula with /quadratic
  content = content.replace(/\/calculators\/quadratic-formula/g, '/quadratic');
  // Replace /calculators/ohms-law with /physics/ohms-law
  content = content.replace(/\/calculators\/ohms-law/g, '/physics/ohms-law');
  // Replace /calculators/scientific-calculator with /
  content = content.replace(/\/calculators\/scientific-calculator/g, '/');
  // Replace /calculators/2d-graphing with /graphing
  content = content.replace(/\/calculators\/2d-graphing/g, '/graphing');
  // Replace /calculators/complex-numbers with /complex-calculator
  content = content.replace(/\/calculators\/complex-numbers/g, '/complex-calculator');

  fs.writeFileSync(fullPath, content);
  console.log(`Fixed: ${page.file}`);
});

console.log('All calculator duplicate pages fixed!');