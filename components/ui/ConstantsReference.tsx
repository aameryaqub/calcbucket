'use client';

import React, { useState } from 'react';
import { Copy, Check, Search } from 'lucide-react';
import KaTeXBlock from '@/components/ui/KaTeXBlock';

interface ConstantEntry {
  name: string;
  symbol: string;
  value: string;
  unit: string;
  uncertainty: string;
  category: 'Universal' | 'Electromagnetic' | 'Atomic & Quantum' | 'Thermodynamic';
}

const CODATA_2022_CONSTANTS: ConstantEntry[] = [
  { name: 'Speed of light in vacuum', symbol: 'c', value: '299792458', unit: 'm s⁻¹', uncertainty: 'exact', category: 'Universal' },
  { name: 'Planck constant', symbol: 'h', value: '6.62607015e-34', unit: 'J s', uncertainty: 'exact', category: 'Universal' },
  { name: 'Reduced Planck constant', symbol: '\\hbar', value: '1.054571817e-34', unit: 'J s', uncertainty: 'exact', category: 'Universal' },
  { name: 'Newtonian constant of gravitation', symbol: 'G', value: '6.67430e-11', unit: 'm³ kg⁻¹ s⁻²', uncertainty: '2.2e-5', category: 'Universal' },
  { name: 'Elementary charge', symbol: 'e', value: '1.602176634e-19', unit: 'C', uncertainty: 'exact', category: 'Electromagnetic' },
  { name: 'Vacuum electric permittivity', symbol: '\\varepsilon_0', value: '8.8541878188e-12', unit: 'F m⁻¹', uncertainty: '1.6e-10', category: 'Electromagnetic' },
  { name: 'Vacuum magnetic permeability', symbol: '\\mu_0', value: '1.25663706127e-6', unit: 'N A⁻²', uncertainty: '1.6e-10', category: 'Electromagnetic' },
  { name: 'Boltzmann constant', symbol: 'k_B', value: '1.380649e-23', unit: 'J K⁻¹', uncertainty: 'exact', category: 'Thermodynamic' },
  { name: 'Avogadro constant', symbol: 'N_A', value: '6.02214076e23', unit: 'mol⁻¹', uncertainty: 'exact', category: 'Thermodynamic' },
  { name: 'Molar gas constant', symbol: 'R', value: '8.314462618', unit: 'J mol⁻¹ K⁻¹', uncertainty: 'exact', category: 'Thermodynamic' },
  { name: 'Stefan-Boltzmann constant', symbol: '\\sigma', value: '5.670374419e-8', unit: 'W m⁻² K⁻⁴', uncertainty: 'exact', category: 'Thermodynamic' },
  { name: 'Electron mass', symbol: 'm_e', value: '9.1093837139e-31', unit: 'kg', uncertainty: '3.1e-10', category: 'Atomic & Quantum' },
  { name: 'Proton mass', symbol: 'm_p', value: '1.67262192595e-27', unit: 'kg', uncertainty: '3.1e-10', category: 'Atomic & Quantum' },
  { name: 'Fine-structure constant', symbol: '\\alpha', value: '7.2973525643e-3', unit: 'dimensionless', uncertainty: '1.6e-10', category: 'Atomic & Quantum' },
  { name: 'Rydberg constant', symbol: 'R_\\infty', value: '10973731.568157', unit: 'm⁻¹', uncertainty: '1.1e-12', category: 'Atomic & Quantum' },
  { name: 'Standard acceleration of gravity', symbol: 'g_n', value: '9.80665', unit: 'm s⁻²', uncertainty: 'exact', category: 'Universal' },
];

export default function ConstantsReference() {
  const [query, setQuery] = useState('');
  const [copiedSymbol, setCopiedSymbol] = useState<string | null>(null);

  const filtered = CODATA_2022_CONSTANTS.filter(
    c =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.symbol.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedSymbol(key);
    setTimeout(() => setCopiedSymbol(null), 1500);
  };

  return (
    <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-card space-y-5">
      <div className="relative">
        <Search className="w-4 h-4 text-on-surface/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Filter constants by name, symbol, or category..."
          aria-label="Filter physical constants"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant text-sm focus:outline-none focus:border-secondary"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-surface-container-low border-b border-outline-variant/60">
            <tr>
              <th className="px-3 py-2.5 font-semibold text-primary">Constant</th>
              <th className="px-3 py-2.5 font-semibold text-primary">Symbol</th>
              <th className="px-3 py-2.5 font-semibold text-primary">Value</th>
              <th className="px-3 py-2.5 font-semibold text-primary">Unit</th>
              <th className="px-3 py-2.5 font-semibold text-primary">Rel. Uncert.</th>
              <th className="px-3 py-2.5 font-semibold text-primary text-right">Copy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/30">
            {filtered.map(c => (
              <tr key={c.name} className="hover:bg-surface-container-low/50">
                <td className="px-3 py-3">
                  <div className="font-medium text-on-surface">{c.name}</div>
                  <div className="text-[11px] text-on-surface/50">{c.category}</div>
                </td>
                <td className="px-3 py-3">
                  <KaTeXBlock math={c.symbol} />
                </td>
                <td className="px-3 py-3 font-mono text-primary font-semibold">{c.value}</td>
                <td className="px-3 py-3 font-mono text-on-surface/70">{c.unit}</td>
                <td className="px-3 py-3 font-mono text-on-surface/60">{c.uncertainty}</td>
                <td className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleCopy(c.value, c.name)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-outline-variant text-xs hover:border-secondary hover:text-secondary transition-colors"
                    aria-label={`Copy value of ${c.name}`}
                  >
                    {copiedSymbol === c.name ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedSymbol === c.name ? 'Copied' : 'Copy'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
