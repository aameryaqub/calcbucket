import type { Metadata } from 'next';
import CalcPageShell, { calcPageMetadata } from '@/components/templates/CalcPageShell';
import ContactFormClient from '@/components/contact/ContactFormClient';

export const metadata: Metadata = calcPageMetadata(
  'Contact CalcBucket — Feedback & Questions',
  'Send feedback, bug reports, or new calculator requests to CalcBucket. Static form with mailto fallback and zero server data storage.',
  '/contact'
);

export default function ContactPage() {
  return (
    <CalcPageShell
      title="Contact Us"
      h1="Contact Us"
      intro="Have a bug report, feature request, or partnership inquiry? Fill out the form below to prepare your message — no personal data is stored on our servers."
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      showAdSlots={false}
      showAffiliate={false}
      calculator={<ContactFormClient />}
      related={[
        { href: '/about', label: 'About CalcBucket' },
        { href: '/calculators', label: 'All Calculators' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/terms-of-service', label: 'Terms of Service' },
      ]}
    />
  );
}
