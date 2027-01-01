import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Student Data Privacy Policy (FERPA & COPPA)',
  'CalcBucket runs math computations locally in your browser with zero student accounts, zero personal data storage, and FERPA/COPPA-aligned privacy.',
  '/privacy-policy'
);

export default function PrivacyPolicyPage() {
  return (
    <CalcPageShell
      title="Student Data Privacy Policy"
      h1="Student Data Privacy (FERPA & COPPA)"
      intro="CalcBucket is engineered for 100% client-side privacy. Mathematical expressions and inputs are evaluated locally in your browser without requiring accounts or personal identifiers."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Privacy Policy' },
      ]}
      showAdSlots={false}
      showAffiliate={false}
      calculator={
        <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6 text-sm text-on-surface/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">1. Zero-Account, Client-Side Execution</h2>
            <p>
              All 40+ calculators on CalcBucket execute deterministically inside your browser using JavaScript and Decimal.js. Your homework expressions, matrices, and datasets never leave your device during standard calculations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">2. FERPA &amp; COPPA Alignment</h2>
            <p>
              Because CalcBucket does not require registration, names, student IDs, or email addresses, no Personally Identifiable Information (PII) or education records are collected or stored by our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">3. Optional AI Explanation Requests</h2>
            <p>
              If you explicitly click &ldquo;Explain with AI&rdquo; on a calculator result, only the anonymized mathematical problem context (calculator name, inputs, formula, and result) is sent to the <code>/api/ai/explain</code> endpoint to generate a tutoring explanation. Do not include personal information in calculator inputs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">4. Local Storage &amp; Offline PWA</h2>
            <p>
              Calculation history tapes and angle-mode preferences (DEG/RAD) are stored strictly in your browser&apos;s local storage so they remain private and available offline. You can clear them at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-headline text-lg font-bold text-primary">5. Advertising Cookies &amp; Affiliate Disclosure</h2>
            <p>
              Third-party advertising partners (such as Google AdSense) may use cookies to serve relevant ads based on prior visits to this or other websites. You may opt out of personalized advertising by visiting Google Ads Settings. Some calculator pages also include clearly labeled affiliate links to physical study calculators.
            </p>
          </section>
        </div>
      }
      related={[
        { href: '/academic-integrity', label: 'Academic Integrity Policy' },
        { href: '/accessibility', label: 'Accessibility Standards' },
        { href: '/about', label: 'About CalcBucket' },
        { href: '/calculators', label: 'All Calculators' },
      ]}
    />
  );
}
