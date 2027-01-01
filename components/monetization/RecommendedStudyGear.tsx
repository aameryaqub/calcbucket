import React from 'react';
import { ExternalLink, Award, CheckCircle2 } from 'lucide-react';
import { MONETIZATION_CONFIG, buildAmazonAffiliateUrl } from '@/config/monetization';

export default function RecommendedStudyGear() {
  return (
    <section
      aria-labelledby="study-gear-heading"
      className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-secondary mb-1">
            <Award className="w-3.5 h-3.5" />
            Affiliate Disclosure · Reader-Supported
          </div>
          <h2
            id="study-gear-heading"
            className="font-headline text-xl font-bold text-primary"
          >
            Recommended Study Gear &amp; Calculators
          </h2>
          <p className="text-xs text-on-surface/65 mt-0.5">
            Need a physical exam-approved calculator or lab notebook? Compare our top picks for university STEM courses.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MONETIZATION_CONFIG.studyGearProducts.map(item => (
          <div
            key={item.id}
            className="flex flex-col justify-between border border-outline-variant/80 rounded-xl p-4 bg-surface-container-lowest hover:border-secondary transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-block rounded-full bg-brand-100 text-secondary text-[10px] font-semibold px-2 py-0.5">
                  {item.tag}
                </span>
                <span className="font-mono text-xs font-bold text-primary">
                  {item.priceRange}
                </span>
              </div>
              <h3 className="font-headline text-sm font-bold text-on-surface leading-snug">
                {item.name}
              </h3>
              <p className="text-[11px] text-on-surface/65 font-medium">
                {item.bestFor}
              </p>
              <ul className="space-y-1.5 pt-1">
                {item.highlights.map(h => (
                  <li
                    key={h}
                    className="flex items-start gap-1.5 text-xs text-on-surface/75"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <a
                href={buildAmazonAffiliateUrl(item.asin)}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-container text-white text-xs font-semibold px-3 py-2 hover:opacity-95 transition-opacity"
              >
                Check Price on Amazon
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-on-surface/55 leading-relaxed">
        {MONETIZATION_CONFIG.affiliateDisclosure}
      </p>
    </section>
  );
}
