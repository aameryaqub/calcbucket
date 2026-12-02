'use client';

import { useState, useCallback, useMemo } from 'react';

interface Unit {
  key: string;
  label: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

interface Category {
  key: string;
  label: string;
  units: Unit[];
  defaultUnit: string;
}

const CATEGORIES: Category[] = [
  {
    key: 'length',
    label: 'Length',
    defaultUnit: 'm',
    units: [
      { key: 'mm', label: 'Millimeter', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { key: 'cm', label: 'Centimeter', toBase: v => v / 100, fromBase: v => v * 100 },
      { key: 'm', label: 'Meter', toBase: v => v, fromBase: v => v },
      { key: 'km', label: 'Kilometer', toBase: v => v * 1000, fromBase: v => v / 1000 },
      { key: 'in', label: 'Inch', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
      { key: 'ft', label: 'Foot', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
      { key: 'yd', label: 'Yard', toBase: v => v * 0.9144, fromBase: v => v / 0.9144 },
      { key: 'mi', label: 'Mile', toBase: v => v * 1609.344, fromBase: v => v / 1609.344 },
    ],
  },
  {
    key: 'area',
    label: 'Area',
    defaultUnit: 'm2',
    units: [
      { key: 'mm2', label: 'mm²', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
      { key: 'cm2', label: 'cm²', toBase: v => v / 1e4, fromBase: v => v * 1e4 },
      { key: 'm2', label: 'm²', toBase: v => v, fromBase: v => v },
      { key: 'km2', label: 'km²', toBase: v => v * 1e6, fromBase: v => v / 1e6 },
      { key: 'in2', label: 'in²', toBase: v => v * 0.00064516, fromBase: v => v / 0.00064516 },
      { key: 'ft2', label: 'ft²', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
      { key: 'ac', label: 'Acre', toBase: v => v * 4046.86, fromBase: v => v / 4046.86 },
      { key: 'ha', label: 'Hectare', toBase: v => v * 10000, fromBase: v => v / 10000 },
    ],
  },
  {
    key: 'volume',
    label: 'Volume',
    defaultUnit: 'm3',
    units: [
      { key: 'ml', label: 'Milliliter', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
      { key: 'l', label: 'Liter', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { key: 'm3', label: 'm³', toBase: v => v, fromBase: v => v },
      { key: 'in3', label: 'in³', toBase: v => v * 0.0000163871, fromBase: v => v / 0.0000163871 },
      { key: 'ft3', label: 'ft³', toBase: v => v * 0.0283168, fromBase: v => v / 0.0283168 },
      { key: 'gal', label: 'Gallon (US)', toBase: v => v * 0.00378541, fromBase: v => v / 0.00378541 },
    ],
  },
  {
    key: 'mass',
    label: 'Mass',
    defaultUnit: 'kg',
    units: [
      { key: 'mg', label: 'Milligram', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
      { key: 'g', label: 'Gram', toBase: v => v / 1000, fromBase: v => v * 1000 },
      { key: 'kg', label: 'Kilogram', toBase: v => v, fromBase: v => v },
      { key: 't', label: 'Metric Tonne', toBase: v => v * 1000, fromBase: v => v / 1000 },
      { key: 'oz', label: 'Ounce', toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
      { key: 'lb', label: 'Pound', toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
      { key: 'st', label: 'Stone', toBase: v => v * 6.35029, fromBase: v => v / 6.35029 },
    ],
  },
  {
    key: 'temperature',
    label: 'Temperature',
    defaultUnit: 'c',
    units: [
      { key: 'c', label: 'Celsius', toBase: v => v, fromBase: v => v },
      { key: 'f', label: 'Fahrenheit', toBase: v => (v - 32) * 5/9, fromBase: v => v * 9/5 + 32 },
      { key: 'k', label: 'Kelvin', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
      { key: 'r', label: 'Rankine', toBase: v => (v - 491.67) * 5/9, fromBase: v => v * 9/5 + 491.67 },
    ],
  },
  {
    key: 'speed',
    label: 'Speed',
    defaultUnit: 'ms',
    units: [
      { key: 'ms', label: 'm/s', toBase: v => v, fromBase: v => v },
      { key: 'kmh', label: 'km/h', toBase: v => v / 3.6, fromBase: v => v * 3.6 },
      { key: 'mph', label: 'mph', toBase: v => v * 0.44704, fromBase: v => v / 0.44704 },
      { key: 'kn', label: 'Knot', toBase: v => v * 0.514444, fromBase: v => v / 0.514444 },
      { key: 'mach', label: 'Mach', toBase: v => v * 343, fromBase: v => v / 343 },
    ],
  },
];

interface UnitConverterProps {
  category?: string;
  onResult?: (value: number, fromUnit: string, toUnit: string) => void;
}

export default function UnitConverter({ category: initialCategory, onResult }: UnitConverterProps) {
  const [category, setCategory] = useState(initialCategory || 'length');
  const [fromUnit, setFromUnit] = useState(CATEGORIES[0].defaultUnit);
  const [toUnit, setToUnit] = useState(CATEGORIES[0].units[1].key);
  const [inputValue, setInputValue] = useState('');

  const cat = useMemo(() => CATEGORIES.find(c => c.key === category) || CATEGORIES[0], [category]);
  const fromUnitDef = cat.units.find(u => u.key === fromUnit)!;
  const toUnitDef = cat.units.find(u => u.key === toUnit)!;

  const result = useMemo(() => {
    if (!inputValue.trim()) return '';
    const val = parseFloat(inputValue);
    if (isNaN(val)) return 'Invalid';
    const base = fromUnitDef.toBase(val);
    const converted = toUnitDef.fromBase(base);
    return converted.toFixed(6).replace(/\.?0+$/, '');
  }, [inputValue, fromUnitDef, toUnitDef]);

  const handleInputChange = useCallback((value: string) => {
    setInputValue(value);
    if (value.trim()) {
      const val = parseFloat(value);
      if (!isNaN(val)) {
        const base = fromUnitDef.toBase(val);
        const converted = toUnitDef.fromBase(base);
        onResult?.(converted, fromUnit, toUnit);
      }
    }
  }, [fromUnitDef, toUnitDef, toUnit, onResult]);

  const swapUnits = useCallback(() => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setInputValue(result);
  }, [fromUnit, toUnit, result]);

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-6 max-w-2xl">
      <h2 className="text-xl font-bold text-primary-container">Unit Converter</h2>

      <div className="flex gap-4 flex-wrap">
        <select
          value={category}
          onChange={e => { setCategory(e.target.value); setFromUnit(CATEGORIES.find(c => c.key === e.target.value)!.defaultUnit); setToUnit(CATEGORIES.find(c => c.key === e.target.value)!.units[1].key); }}
          className="flex-1 border border-outline-variant rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-secondary"
        >
          {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
          <select
            value={fromUnit}
            onChange={e => setFromUnit(e.target.value)}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-secondary"
          >
            {cat.units.map(u => <option key={u.key} value={u.key}>{u.label} ({u.key})</option>)}
          </select>
        </div>

        <div className="flex items-center justify-center">
          <button onClick={swapUnits} className="p-2 rounded-lg bg-secondary text-white hover:bg-primary-container transition-colors" aria-label="Swap units">
            ↻
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
          <select
            value={toUnit}
            onChange={e => setToUnit(e.target.value)}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-secondary"
          >
            {cat.units.map(u => <option key={u.key} value={u.key}>{u.label} ({u.key})</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
          <input
            type="text"
            value={inputValue}
            onChange={e => handleInputChange(e.target.value)}
            placeholder="Enter value"
            className="w-full font-mono text-lg bg-white border border-outline-variant rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Result</label>
          <div className="w-full font-mono text-lg bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-secondary">
            {result || '—'}
          </div>
        </div>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold text-on-surface mb-3">All Conversions for {cat.label}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
          {cat.units.filter(u => u.key !== fromUnit).map(u => {
            if (!inputValue.trim()) return <div key={u.key} className="text-gray-400">{u.label}: —</div>;
            const val = parseFloat(inputValue);
            if (isNaN(val)) return <div key={u.key} className="text-red-500">{u.label}: Invalid</div>;
            const base = fromUnitDef.toBase(val);
            const converted = u.fromBase(base);
            return (
              <div key={u.key} className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2">
                <div className="text-xs text-on-surface/60">{u.label}</div>
                <div className="font-mono font-semibold">{converted.toFixed(4).replace(/\.?0+$/, '')} {u.key}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}