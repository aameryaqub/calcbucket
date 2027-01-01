import type { Metadata } from 'next';
import GuideArticlePage from '@/app/guides/[slug]/page';
import { calcPageMetadata } from '@/components/templates/CalcPageShell';
import { getGuideBySlug } from '@/data/guides';

const TARGET_SLUG = 'degrees-vs-radians-scientific-calculator-guide';
const guide = getGuideBySlug(TARGET_SLUG);

export const metadata: Metadata = guide
  ? calcPageMetadata(guide.metaTitle, guide.metaDescription, '/guides/degrees-vs-radians')
  : calcPageMetadata(
      'Degrees vs. Radians Guide',
      'Learn when to use DEG vs. RAD mode on a scientific calculator and how to convert between degrees and radians.',
      '/guides/degrees-vs-radians'
    );

export default function DegreesVsRadiansGuidePage() {
  return <GuideArticlePage params={{ slug: TARGET_SLUG }} />;
}
