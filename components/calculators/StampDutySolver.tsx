'use client';

import React, { useState } from 'react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';
import AiExplanationCard from '@/components/ai/AiExplanationCard';

type BuyerProfile = 'uk-standard' | 'uk-first-time' | 'uk-additional';

interface Band {
  upTo: number;
  rate: number;
  label: string;
}

const BANDS: Record<BuyerProfile, Band[]> = {
  'uk-standard': [
    { upTo: 250000, rate: 0.0, label: 'Up to £250,000' },
    { upTo: 925000, rate: 0.05, label: '£250,001 – £925,000' },
    { upTo: 1500000, rate: 0.1, label: '£925,001 – £1,500,000' },
    { upTo: Infinity, rate: 0.12, label: 'Over £1,500,000' },
  ],
  'uk-first-time': [
    { upTo: 425000, rate: 0.0, label: 'Up to £425,000' },
    { upTo: 625000, rate: 0.05, label: '£425,001 – £625,000' },
    { upTo: 925000, rate: 0.05, label: '£625,001 – £925,000' },
    { upTo: 1500000, rate: 0.1, label: '£925,001 – £1,500,000' },
    { upTo: Infinity, rate: 0.12, label: 'Over £1,500,000' },
  ],
  'uk-additional': [
    { upTo: 250000, rate: 0.05, label: 'Up to £250,000 (+5% surcharge)' },
    { upTo: 925000, rate: 0.1, label: '£250,001 – £925,000 (+5% surcharge)' },
    { upTo: 1500000, rate: 0.15, label: '£925,001 – £1,500,000 (+5% surcharge)' },
    { upTo: Infinity, rate: 0.17, label: 'Over £1,500,000 (+5% surcharge)' },
  ],
};

export default function StampDutySolver() {
  const [priceInput, setPriceInput] = useState('450000');
  const [profile, setProfile] = useState<BuyerProfile>('uk-standard');

  const price = parseFloat(priceInput);
  const valid = !Number.isNaN(price) && price >= 0;

  // First-time buyer relief in UK applies only when property <= £625,000
  const effectiveBands =
    profile === 'uk-first-time' && valid && price > 625000 ? BANDS['uk-standard'] : BANDS[profile];

  let prevLimit = 0;
  let totalTax = 0;
  const breakdown: { label: string; taxable: number; rate: number; tax: number }[] = [];

  if (valid) {
    for (const band of effectiveBands) {
      if (price <= prevLimit) break;
      const taxable = Math.min(price, band.upTo) - prevLimit;
      const tax = taxable * band.rate;
      totalTax += tax;
      breakdown.push({ label: band.label, taxable, rate: band.rate, tax });
      prevLimit = band.upTo;
    }
  }

  const effectiveRate = valid && price > 0 ? (totalTax / price) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="sd-price" className="block text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-1.5">
              Property Purchase Price (£)
            </label>
            <input
              id="sd-price"
              type="number"
              min="0"
              step="1000"
              value={priceInput}
              onChange={e => setPriceInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant font-mono text-base focus:outline-none focus:border-secondary"
            />
          </div>
          <div>
            <label htmlFor="sd-profile" className="block text-xs font-semibold uppercase tracking-wider text-on-surface/70 mb-1.5">
              Buyer Profile
            </label>
            <select
              id="sd-profile"
              value={profile}
              onChange={e => setProfile(e.target.value as BuyerProfile)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-outline-variant bg-white text-sm font-medium focus:outline-none focus:border-secondary"
            >
              <option value="uk-standard">Standard Residential Buyer</option>
              <option value="uk-first-time">First-Time Buyer (Relief up to £625k)</option>
              <option value="uk-additional">Additional Property / Buy-to-Let (+5%)</option>
            </select>
          </div>
        </div>

        {valid ? (
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/60 p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 border border-outline-variant/50">
                <div className="text-xs font-semibold uppercase tracking-wider text-secondary">Total Stamp Duty</div>
                <div className="text-2xl font-mono font-bold text-primary mt-1">
                  £{totalTax.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-outline-variant/50">
                <div className="text-xs font-semibold uppercase tracking-wider text-on-surface/60">Effective Tax Rate</div>
                <div className="text-2xl font-mono font-bold text-primary mt-1">{effectiveRate.toFixed(2)}%</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-outline-variant/50">
                <div className="text-xs font-semibold uppercase tracking-wider text-on-surface/60">Total Outlay</div>
                <div className="text-2xl font-mono font-bold text-primary mt-1">
                  £{(price + totalTax).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-outline-variant/50 overflow-hidden">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-container-low border-b border-outline-variant/50">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold text-primary">Price Band</th>
                    <th className="px-4 py-2.5 font-semibold text-primary">Taxable Slice</th>
                    <th className="px-4 py-2.5 font-semibold text-primary">Rate</th>
                    <th className="px-4 py-2.5 font-semibold text-primary text-right">Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30">
                  {breakdown.map(row => (
                    <tr key={row.label}>
                      <td className="px-4 py-2.5">{row.label}</td>
                      <td className="px-4 py-2.5 font-mono">£{row.taxable.toLocaleString('en-GB')}</td>
                      <td className="px-4 py-2.5 font-mono">{(row.rate * 100).toFixed(0)}%</td>
                      <td className="px-4 py-2.5 font-mono font-semibold text-right">
                        £{row.tax.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-xl p-4 border border-outline-variant/50 overflow-x-auto">
              <KaTeXBlock
                math={`\\text{Effective Rate} = \\frac{${totalTax.toFixed(2)}}{${price.toFixed(2)}} \\times 100\\% = ${effectiveRate.toFixed(2)}\\%`}
                displayMode
              />
            </div>
          </div>
        ) : (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-4">
            Please enter a valid non-negative property price.
          </div>
        )}
      </div>

      {valid && (
        <AiExplanationCard
          calculatorName="Stamp Duty Calculator"
          inputs={{ propertyPrice: `£${price}`, profile }}
          result={`£${totalTax.toFixed(2)} (${effectiveRate.toFixed(2)}% effective)`}
          formula="Progressive marginal tax brackets"
          topic="Property Transfer Taxation"
        />
      )}
    </div>
  );
}
