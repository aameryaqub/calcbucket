import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'About CalcBucket — Free Online STEM Calculators',
  'CalcBucket provides 40+ free arbitrary-precision calculators for math, physics, chemistry, and computer science with a zero layout-shift experience.',
  '/about'
);

export default function AboutPage() {
  return (
    <CalcPageShell
      title="About CalcBucket"
      h1="About CalcBucket"
      intro="CalcBucket exists to give students, engineers, and educators instant access to accurate, step-by-step calculators — no signup, zero layout-shift experience, and client-side privacy."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      showAdSlots={false}
      showAffiliate={false}
      calculator={
        <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6 text-sm text-on-surface/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Our Mission</h2>
            <p>
              Every STEM student deserves fast, transparent calculation tools that show not just an answer, but the exact formula, intermediate substitutions, and step-by-step derivation behind it.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">32-Digit Arbitrary Precision</h2>
            <p>
              Unlike basic web calculators that suffer from IEEE 754 binary floating-point artifacts (such as <code>0.1 + 0.2 = 0.30000000000000004</code>), CalcBucket&apos;s numerical engine is configured with <strong>Decimal.js at 32 significant decimal digits</strong>. That gives university students, labs, and engineers twice the precision of standard 64-bit hardware floats.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Zero Layout-Shift Experience</h2>
            <p>
              CalcBucket is supported by reserved, fixed-height display ad containers and clearly labeled study-gear recommendations so content and calculator buttons never jump unexpectedly while you work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">Privacy &amp; Accessibility</h2>
            <p>
              All core math evaluations run locally inside your browser with no account required. We design toward WCAG 2.1 Level AA standards with keyboard navigation, semantic landmarks, and high-contrast typography.
            </p>
          </section>
        </div>
      }
      related={[
        { href: '/calculators', label: 'All Calculators' },
        { href: '/guides', label: 'STEM Study Guides' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
      ]}
    />
  );
}
