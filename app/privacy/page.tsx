import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/app/privacy-policy/page';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Client-Side Privacy Policy & Zero Tracking',
  'CalcBucket runs math calculations locally in your browser with zero user accounts and transparent advertising/affiliate disclosures.',
  '/privacy'
);

export default PrivacyPolicyPage;
