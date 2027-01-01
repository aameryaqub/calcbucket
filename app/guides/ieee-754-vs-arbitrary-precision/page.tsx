import type { Metadata } from 'next';
import GuideArticlePage from '@/app/guides/[slug]/page';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { getGuideBySlug } from '@/data/guides';

const TARGET_SLUG = 'ieee-754-floating-point-vs-arbitrary-precision';
const guide = getGuideBySlug(TARGET_SLUG);

export const metadata: Metadata = guide
  ? calcPageMetadata(guide.metaTitle, guide.metaDescription, '/guides/ieee-754-vs-arbitrary-precision')
  : calcPageMetadata(
      'IEEE 754 vs. Arbitrary Precision',
      'Understand why 0.1 + 0.2 ≠ 0.3 in IEEE 754 binary floating-point math and how CalcBucket uses 32-digit Decimal.js.',
      '/guides/ieee-754-vs-arbitrary-precision'
    );

export default function Ieee754VsArbitraryPrecisionGuidePage() {
  return <GuideArticlePage params={{ slug: TARGET_SLUG }} />;
}
