import type { Metadata } from 'next';
import TermsOfServicePage from '@/app/terms-of-service/page';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';

export const metadata: Metadata = calcPageMetadata(
  'Terms of Service for Free STEM Calculators',
  'Terms of service for using CalcBucket online scientific, algebra, calculus, and physics calculators for personal, academic, and STEM study.',
  '/terms'
);

export default TermsOfServicePage;
