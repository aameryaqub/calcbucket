import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'Terms of Service for Free STEM Calculators',
  description: 'Terms of service for using CalcBucket online scientific, algebra, calculus, and physics calculators for personal, academic, and STEM study.',
  alternates: { canonical: 'https://calcbucket.com/terms' },
};

export default function TermsPage() {
  return (
    <CalcPageShell
      title="Terms of Service"
      h1="Terms of Service"
      intro="By using CalcBucket, you agree to these terms. If you do not agree, do not use the site."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
      calculator={<div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card"><p className="text-on-surface/70">This page is under construction.</p></div>}
    />
  );
}