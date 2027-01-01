import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Terms of Service — CalcBucket',
  'Terms of service governing your use of CalcBucket online scientific, algebra, calculus, physics, and engineering calculators.',
  '/terms-of-service'
);

export default function TermsOfServicePage() {
  return (
    <CalcPageShell
      title="Terms of Service"
      h1="Terms of Service"
      intro="By accessing or using CalcBucket.com, you agree to these terms of service. Please read them carefully."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]}
      showAdSlots={false}
      showAffiliate={false}
      calculator={
        <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6 text-sm text-on-surface/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">1. Educational &amp; Reference Use</h2>
            <p>
              CalcBucket provides online calculators, step-by-step derivations, and STEM study guides for educational, personal, and engineering reference purposes. While we use 32-digit Decimal.js arithmetic and automated tests, you should independently verify mission-critical engineering, medical, or financial computations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">2. Academic Integrity</h2>
            <p>
              CalcBucket is designed to help you understand mathematical methods and check your own work. Do not use any online solver in violation of your school or university&apos;s exam or homework policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">3. Advertising &amp; Affiliate Links</h2>
            <p>
              To keep CalcBucket free for students worldwide, pages may display reserved-space advertisements (such as Google AdSense) and clearly labeled affiliate product links (such as recommended physical calculators). Qualifying purchases made through affiliate links may earn CalcBucket a small commission at no additional cost to you.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">4. Limitation of Liability</h2>
            <p>
              CalcBucket is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied. CalcBucket and its operators are not liable for any damages arising from the use or inability to use this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">5. Changes to These Terms</h2>
            <p>
              We may update these terms periodically to reflect new tools, policies, or legal requirements. Continued use of CalcBucket after updates constitutes acceptance of the revised terms.
            </p>
          </section>
        </div>
      }
      related={[
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/academic-integrity', label: 'Academic Integrity Policy' },
        { href: '/accessibility', label: 'Accessibility Standards' },
        { href: '/contact', label: 'Contact Us' },
      ]}
    />
  );
}
