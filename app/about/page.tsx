import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'About CalcBucket — Free Online Calculators',
  description: 'CalcBucket provides 43 free calculators for math, physics, chemistry, and statistics. All calculations run in your browser — no server, no accounts, no tracking.',
  alternates: { canonical: 'https://calcbucket.com/about' },
};

export default function AboutPage() {
  return (
    <CalcPageShell
      title="About CalcBucket"
      h1="About CalcBucket"
      intro="CalcBucket exists to give students, engineers, and curious minds instant access to accurate, step-by-step calculators — no signup, no ads, no data collection. Every calculator shows the formula, the derivation, and the exact result."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      calculator={<div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card"><p className="text-on-surface/70">This page is under construction.</p></div>}
    />
  );
}