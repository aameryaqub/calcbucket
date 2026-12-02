import { TIER1_CONTENT } from './tier1';
import { TIER2_CONTENT } from './tier2';
import { TIER3_CONTENT } from './tier3';
import { TIER4_CONTENT } from './tier4';

export const ALL_CONTENT = {
  ...TIER1_CONTENT,
  ...TIER2_CONTENT,
  ...TIER3_CONTENT,
  ...TIER4_CONTENT,
};

export function getContent(slug: string) {
  return ALL_CONTENT[slug];
}

export function getCalculatorContent(slug: string) {
  return ALL_CONTENT[slug];
}

export function getStaticPageContent(slug: string) {
  return ALL_CONTENT[slug];
}