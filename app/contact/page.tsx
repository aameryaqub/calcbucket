import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'Contact CalcBucket — Feedback & Questions',
  description: 'Send feedback or questions. Static form with mailto fallback — no backend, no database.',
  alternates: { canonical: 'https://calcbucket.com/contact' },
};

export default function ContactPage() {
  return (
    <CalcPageShell
      title="Contact Us"
      h1="Contact Us"
      intro="Fill out the form below. On submit, your default email client will open with the message pre-filled (mailto fallback). No data is stored on our servers."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      calculator={<div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card"><p className="text-on-surface/70">This page is under construction.</p></div>}
    />
  );
}