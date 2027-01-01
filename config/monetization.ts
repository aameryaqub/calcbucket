export interface AffiliateProduct {
  id: string;
  name: string;
  tag: string;
  bestFor: string;
  highlights: string[];
  priceRange: string;
  asin: string;
}

export const MONETIZATION_CONFIG = {
  /**
   * Google AdSense configuration.
   * Replace with your live publisher ID and ad unit slot IDs from your AdSense dashboard.
   */
  adsensePublisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
  adSlots: {
    leaderboard: '1111111111', // 728x90 Leaderboard (below header)
    sidebar: '2222222222',     // 300x250 Rectangle (beside/below calculators)
    inArticle: '3333333333',   // 336x280 In-Article (guides & homepage)
  },

  /**
   * Amazon Associates configuration.
   * Updating `amazonAssociateTag` updates every affiliate link across all pages automatically.
   */
  amazonAssociateTag: 'calcbucket-20',
  affiliateDisclosure:
    'Affiliate Disclosure: As an Amazon Associate, CalcBucket earns from qualifying purchases at no additional cost to you.',

  /**
   * Study gear & physical calculator recommendations rendered in `RecommendedStudyGear`.
   */
  studyGearProducts: [
    {
      id: 'casio-fx-991ex',
      name: 'Casio fx-991EX ClassWiz',
      tag: 'Best Overall Scientific',
      bestFor: 'University STEM, Calculus & Engineering',
      highlights: [
        'High-resolution Natural Textbook Display',
        '4×4 Matrix, Vector & Complex number solvers',
        'Spreadsheet & QR code graph visualization',
      ],
      priceRange: '$20 – $25',
      asin: 'B00ZZ93346',
    },
    {
      id: 'casio-fx-991cw',
      name: 'Casio fx-991CW ClassWiz',
      tag: 'Newest Model',
      bestFor: 'Modern STEM Classrooms & Lab Work',
      highlights: [
        'Upgraded 4-gradation high-contrast display',
        '540+ scientific, matrix, and statistics functions',
        'Intuitive cursor navigation & Math Box tools',
      ],
      priceRange: '$22 – $28',
      asin: 'B0C5S3L4K5',
    },
    {
      id: 'ti-84-plus-ce',
      name: 'TI-84 Plus CE Python',
      tag: 'Best Graphing Calculator',
      bestFor: 'AP Calculus, SAT/ACT & College Algebra',
      highlights: [
        'Full-color backlit display with built-in Python',
        'Approved for SAT, ACT, AP & IB exams',
        'Rechargeable battery & fast graphing engine',
      ],
      priceRange: '$115 – $135',
      asin: 'B08W8L15S2',
    },
    {
      id: 'engineering-graph-paper',
      name: 'Engineering Graph Paper Notebook',
      tag: 'Essential Lab Gear',
      bestFor: 'Circuit Diagrams, Free-Body Drawings & Proofs',
      highlights: [
        '5×5 quad-ruled green-tint engineering pad',
        'Heavyweight sheets resist ink bleed-through',
        '3-hole punched for binders & lab notebooks',
      ],
      priceRange: '$10 – $15',
      asin: 'B0752W9P5P',
    },
  ] satisfies AffiliateProduct[],
} as const;

export function buildAmazonAffiliateUrl(asin: string): string {
  const tag = encodeURIComponent(MONETIZATION_CONFIG.amazonAssociateTag);
  return `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${tag}`;
}
