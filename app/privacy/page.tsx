import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'Client-Side Privacy Policy & Zero Tracking',
  description: 'CalcBucket runs all math calculations locally in your browser with zero user accounts, zero tracking pixels, and zero personal data collection.',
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