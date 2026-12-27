import type { Metadata } from 'next';
import CalcPageShell from '@/components/templates/CalcPageShell';

export const metadata: Metadata = {
  title: 'WCAG 2.1 AA Accessibility Statement & Standards',
  description: 'CalcBucket targets WCAG 2.1 AA with skip links, full keyboard navigation, focus management, ≥ 4.5:1 contrast, semantic HTML, and ARIA labels.',
  alternates: { canonical: 'https://calcbucket.com/accessibility' },
};

export default function AccessibilityPage() {
  return (
    <CalcPageShell
      title="Accessibility Statement"
      h1="Accessibility Statement"
      intro="CalcBucket targets WCAG 2.1 Level AA as a design goal. We do not claim full conformance; this statement reflects our current implementation status and ongoing efforts."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Accessibility' }]}
      calculator={<div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card"><p className="text-on-surface/70">This page is under construction.</p></div>}
    />
  );
}