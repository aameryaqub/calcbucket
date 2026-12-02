import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'Terms of Service — CalcBucket',
  description: 'Terms of use for CalcBucket calculators. Free for personal and educational use. No warranty.',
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