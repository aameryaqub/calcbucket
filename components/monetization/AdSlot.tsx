import React from 'react';
import { MONETIZATION_CONFIG } from '@/config/monetization';

export type AdSlotVariant = 'leaderboard' | 'sidebar' | 'in-article';

interface AdSlotProps {
  variant: AdSlotVariant;
  className?: string;
}

const SLOT_CONFIG: Record<
  AdSlotVariant,
  { comment: string; label: string; dimensions: string; minHeightClass: string; maxWidthClass: string; slotId: string }
> = {
  leaderboard: {
    comment: '<!-- AD_SLOT_LEADERBOARD -->',
    label: 'Advertisement · 728×90 Leaderboard',
    dimensions: 'min-height: 90px',
    minHeightClass: 'min-h-[90px]',
    maxWidthClass: 'max-w-[728px]',
    slotId: MONETIZATION_CONFIG.adSlots.leaderboard,
  },
  sidebar: {
    comment: '<!-- AD_SLOT_SIDEBAR -->',
    label: 'Advertisement · 300×250 Rectangle',
    dimensions: 'min-height: 250px',
    minHeightClass: 'min-h-[250px]',
    maxWidthClass: 'max-w-[336px]',
    slotId: MONETIZATION_CONFIG.adSlots.sidebar,
  },
  'in-article': {
    comment: '<!-- AD_SLOT_SIDEBAR -->',
    label: 'Advertisement · 336×280 In-Article',
    dimensions: 'min-height: 250px',
    minHeightClass: 'min-h-[250px]',
    maxWidthClass: 'max-w-[728px]',
    slotId: MONETIZATION_CONFIG.adSlots.inArticle,
  },
};

export default function AdSlot({ variant, className = '' }: AdSlotProps) {
  const config = SLOT_CONFIG[variant];

  return (
    <div
      className={`w-full flex justify-center ${className}`}
      data-ad-slot={variant}
      data-ad-client={MONETIZATION_CONFIG.adsensePublisherId}
      data-ad-unit={config.slotId}
      aria-label="Advertisement placeholder"
    >
      {/* Reserved fixed-height container prevents Cumulative Layout Shift (CLS = 0) */}
      <div
        dangerouslySetInnerHTML={{ __html: config.comment }}
        className="sr-only"
      />
      <aside
        className={`w-full ${config.maxWidthClass} ${config.minHeightClass} rounded-xl border border-dashed border-outline-variant/70 bg-surface-container-low/50 flex flex-col items-center justify-center text-center px-4 py-3`}
        style={{ contain: 'layout size' }}
      >
        <span className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant/70">
          {config.label}
        </span>
        <span className="text-[10px] font-sans text-on-surface-variant/50 mt-0.5">
          Reserved space ({config.dimensions}) · Zero layout shift
        </span>
      </aside>
    </div>
  );
}
