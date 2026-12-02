import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'STEM Learning Guides & Tutorials',
  description: 'Free STEM learning guides covering algebra, calculus, physics and statistics. For US university students and AP coursework.',
  alternates: { canonical: 'https://calcbucket.com/tutorials' },
};

const GUIDES = [
  { title: 'Understanding the Quadratic Formula', desc: 'Learn how to derive and apply the quadratic formula to solve polynomial equations.', href: '/quadratic', link: 'Open Quadratic Solver' },
  { title: "Ohm's Law & Circuit Analysis", desc: 'A practical guide to solving basic DC circuit problems using V=IR and P=VI.', href: '/physics/ohms-law', link: "Open Ohm's Law Calculator" },
  { title: 'Introduction to Descriptive Statistics', desc: 'Learn mean, median, mode, standard deviation and how to interpret data distributions.', href: '/statistics', link: 'Open Statistics Calculator' },
  { title: 'Trigonometry Fundamentals', desc: 'Understand the unit circle, six trig functions, and degree-radian conversion.', href: '/trigonometry', link: 'Open Trig Calculator' },
  { title: 'Scientific Notation in STEM', desc: 'How to write, interpret and calculate with very large and very small numbers.', href: '/scientific-notation', link: 'Open Scientific Notation Tool' },
  { title: 'Unit Conversion in Physics', desc: 'A systematic approach to converting between SI, US customary, and other unit systems.', href: '/unit-converter', link: 'Open Unit Converter' },
];

export default function TutorialsPage() {
  return (
    <>
      <div className="bg-primary-container py-10">
        <div className="max-w-6xl mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex gap-2 text-sm text-on-primary-container/70">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-white font-medium" aria-current="page">Tutorials</li>
            </ol>
          </nav>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-white mb-2">STEM Learning Guides</h1>
          <p className="text-on-primary-container/80 text-sm md:text-base max-w-2xl">
            Concise, practical guides connecting mathematical theory to our working calculators.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES.map(({ title, desc, href, link }) => (
            <article key={title} className="bg-white border border-outline-variant rounded-xl p-6 shadow-card flex flex-col gap-3">
              <h2 className="font-headline font-bold text-on-surface">{title}</h2>
              <p className="text-sm text-on-surface/70 flex-1">{desc}</p>
              <Link href={href} className="text-sm font-semibold text-secondary hover:underline">{link} →</Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
