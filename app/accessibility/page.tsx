import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'WCAG 2.1 AA Accessibility Statement & Standards',
  'CalcBucket targets WCAG 2.1 AA with full keyboard navigation, focus management, ≥ 4.5:1 contrast, semantic HTML, and ARIA labels.',
  '/accessibility'
);

export default function AccessibilityPage() {
  return (
    <CalcPageShell
      title="Accessibility Statement"
      h1="Accessibility Statement"
      intro="CalcBucket targets WCAG 2.1 Level AA as a design goal. This statement outlines our current accessibility features and ongoing commitment."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Accessibility' }]}
      showAdSlots={false}
      showAffiliate={false}
      calculator={
        <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6 text-sm text-on-surface/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Keyboard Navigation &amp; Focus</h2>
            <p>
              All calculators, navigation links, and interactive controls are operable via keyboard. Visible focus outlines (`2px` solid accent ring) are maintained on interactive elements to support keyboard-only users.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Semantic Markup &amp; Screen Readers</h2>
            <p>
              Every page includes a single descriptive <code>&lt;h1&gt;</code>, breadcrumb navigation with <code>aria-label</code>, labeled form inputs, and structured headings so assistive technologies can navigate formulas and results reliably.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Color Contrast &amp; Visual Stability</h2>
            <p>
              Text and interactive buttons target at least a 4.5:1 contrast ratio. Reserved fixed-height containers prevent unexpected layout shifts (CLS = 0) for users with visual or motor disabilities.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Feedback</h2>
            <p>
              If you encounter an accessibility barrier on any calculator or guide, please reach out through our Contact page so we can prioritize a fix.
            </p>
          </section>
        </div>
      }
      related={[
        { href: '/contact', label: 'Report an Accessibility Issue' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/about', label: 'About CalcBucket' },
        { href: '/calculators', label: 'All Calculators' },
      ]}
    />
  );
}
