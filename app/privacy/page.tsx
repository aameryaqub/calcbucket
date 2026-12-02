import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — CalcBucket',
  description: 'CalcBucket runs entirely in your browser. No accounts, no tracking, no cookies (until ads are added). Calculations never leave your device.',
  alternates: { canonical: 'https://calcbucket.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <CalcPageShell
      title="Privacy Policy"
      h1="Privacy Policy"
      intro="CalcBucket does not collect, store, or transmit any personal data. All calculations happen locally in your browser using JavaScript. No analytics, no tracking pixels, no third-party scripts."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
      calculator={<div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card"><p className="text-on-surface/70">This page is under construction.</p></div>}
    />
  );
}