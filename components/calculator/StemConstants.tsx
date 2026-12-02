'use client';

import React from 'react';
import { Atom } from 'lucide-react';

interface StemConstantsProps {
  onSelectConstant: (val: string) => void;
}

export const StemConstants: React.FC<StemConstantsProps> = ({ onSelectConstant }) => {
  const constants = [
    { name: 'π (Pi)', val: '3.1415926535', label: '3.1415926535...' },
    { name: 'e (Euler)', val: '2.7182818284', label: '2.7182818284...' },
    { name: 'c (Light)', val: '299792458', label: '2.99792 × 10⁸ m/s' },
    { name: 'h (Planck)', val: '6.62607015e-34', label: '6.62607 × 10⁻³⁴ J·s' },
    { name: 'G (Gravity)', val: '6.67430e-11', label: '6.67430 × 10⁻¹¹' },
    { name: 'N_A (Avogadro)', val: '6.02214076e23', label: '6.02214 × 10²³ mol⁻¹' },
  ];

  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-card p-4 sm:p-5 flex flex-col border border-outline-variant/40">
      <div className="flex items-center justify-between pb-2.5 border-b border-outline-variant/30 mb-3">
        <div className="flex items-center gap-2">
          <Atom className="w-5 h-5 text-secondary" />
          <h3 className="font-headline font-bold text-sm sm:text-base text-primary">
            STEM Constants
          </h3>
        </div>
        <span className="font-mono text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider">
          CODATA 2022
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-left">
        {constants.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => onSelectConstant(c.val)}
            className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container transition-all text-left flex flex-col border border-outline-variant/20 group"
            title={`Insert ${c.name} into calculator`}
          >
            <span className="font-mono text-xs font-bold text-primary group-hover:text-secondary transition-colors">
              {c.name}
            </span>
            <span className="font-mono text-[10px] text-on-surface-variant truncate">
              {c.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
