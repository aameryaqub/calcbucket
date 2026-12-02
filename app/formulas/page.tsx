import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'STEM Mathematical Formulas Library — Algebra, Calculus, Physics',
  description: 'Reference library of key STEM formulas: algebra, geometry, calculus, physics and statistics. For US university students and professors.',
  alternates: { canonical: 'https://calcbucket.com/formulas' },
};

const SECTIONS = [
  { title: 'Algebra', formulas: [
    { name: 'Quadratic Formula', formula: 'x = (−b ± √(b²−4ac)) / 2a' },
    { name: 'Difference of Squares', formula: 'a² − b² = (a+b)(a−b)' },
    { name: 'Perfect Square', formula: '(a ± b)² = a² ± 2ab + b²' },
    { name: 'Laws of Exponents', formula: 'aⁿ · aᵐ = aⁿ⁺ᵐ, (aⁿ)ᵐ = aⁿᵐ' },
  ]},
  { title: 'Geometry', formulas: [
    { name: 'Area of Circle', formula: 'A = πr²' },
    { name: 'Circumference', formula: 'C = 2πr' },
    { name: 'Pythagorean Theorem', formula: 'a² + b² = c²' },
    { name: 'Volume of Sphere', formula: 'V = (4/3)πr³' },
  ]},
  { title: 'Calculus', formulas: [
    { name: 'Power Rule', formula: 'd/dx(xⁿ) = nxⁿ⁻¹' },
    { name: 'Chain Rule', formula: 'd/dx f(g(x)) = f\'(g(x))·g\'(x)' },
    { name: 'Fundamental Theorem', formula: '∫ₐᵇ f\'(x)dx = f(b) − f(a)' },
    { name: 'Product Rule', formula: '(uv)\' = u\'v + uv\'' },
  ]},
  { title: 'Physics', formulas: [
    { name: "Newton's Second Law", formula: 'F = ma' },
    { name: "Ohm's Law", formula: 'V = IR' },
    { name: 'Kinetic Energy', formula: 'KE = ½mv²' },
    { name: 'Gravitational PE', formula: 'PE = mgh' },
  ]},
  { title: 'Statistics', formulas: [
    { name: 'Mean', formula: 'μ = Σxᵢ / n' },
    { name: 'Standard Deviation', formula: 'σ = √(Σ(xᵢ−μ)² / n)' },
    { name: 'Combinations', formula: 'C(n,r) = n! / (r!(n−r)!)' },
    { name: 'Binomial Probability', formula: 'P(X=k) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ' },
  ]},
];

export default function FormulasPage() {
  return (
    <>
      <div className="bg-primary-container py-10">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">Formulas</li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">STEM Mathematical Formulas Library</h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Key formulas across algebra, geometry, calculus, physics, and statistics. Each formula links to a working calculator.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        {SECTIONS.map(({ title, formulas }) => (
          <section key={title}>
            <h2 className="font-headline text-xl font-bold text-on-surface mb-4 border-b border-outline-variant pb-2">{title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {formulas.map(({ name, formula }) => (
                <div key={name} className="bg-white border border-outline-variant rounded-xl p-4 shadow-card">
                  <div className="text-xs font-semibold text-on-surface/60 mb-1">{name}</div>
                  <div className="font-mono text-sm font-bold text-on-surface">{formula}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
