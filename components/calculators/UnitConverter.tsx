'use client';
import React, { useState } from 'react';

type UnitDef = { label: string; toBase: (v: number) => number; fromBase: (v: number) => number };
type Category = { name: string; units: UnitDef[] };

const CATEGORIES: Record<string, Category> = {
  length: { name: 'Length', units: [
    { label: 'Meters (m)', toBase: v => v, fromBase: v => v },
    { label: 'Kilometers (km)', toBase: v => v * 1000, fromBase: v => v / 1000 },
    { label: 'Miles (mi)', toBase: v => v * 1609.344, fromBase: v => v / 1609.344 },
    { label: 'Feet (ft)', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
    { label: 'Inches (in)', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
    { label: 'Centimeters (cm)', toBase: v => v / 100, fromBase: v => v * 100 },
    { label: 'Millimeters (mm)', toBase: v => v / 1000, fromBase: v => v * 1000 },
    { label: 'Yards (yd)', toBase: v => v * 0.9144, fromBase: v => v / 0.9144 },
    { label: 'Nautical miles (nmi)', toBase: v => v * 1852, fromBase: v => v / 1852 },
  ]},
  area: { name: 'Area', units: [
    { label: 'Square meters (m²)', toBase: v => v, fromBase: v => v },
    { label: 'Square kilometers (km²)', toBase: v => v * 1e6, fromBase: v => v / 1e6 },
    { label: 'Square miles (mi²)', toBase: v => v * 2589988.11, fromBase: v => v / 2589988.11 },
    { label: 'Square feet (ft²)', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
    { label: 'Acres', toBase: v => v * 4046.86, fromBase: v => v / 4046.86 },
    { label: 'Hectares (ha)', toBase: v => v * 10000, fromBase: v => v / 10000 },
  ]},
  volume: { name: 'Volume', units: [
    { label: 'Liters (L)', toBase: v => v, fromBase: v => v },
    { label: 'Milliliters (mL)', toBase: v => v / 1000, fromBase: v => v * 1000 },
    { label: 'Cubic meters (m³)', toBase: v => v * 1000, fromBase: v => v / 1000 },
    { label: 'Gallons (US)', toBase: v => v * 3.78541, fromBase: v => v / 3.78541 },
    { label: 'Fluid ounces (US)', toBase: v => v * 0.0295735, fromBase: v => v / 0.0295735 },
    { label: 'Cups (US)', toBase: v => v * 0.236588, fromBase: v => v / 0.236588 },
    { label: 'Pints (US)', toBase: v => v * 0.473176, fromBase: v => v / 0.473176 },
    { label: 'Quarts (US)', toBase: v => v * 0.946353, fromBase: v => v / 0.946353 },
  ]},
  mass: { name: 'Mass', units: [
    { label: 'Kilograms (kg)', toBase: v => v, fromBase: v => v },
    { label: 'Grams (g)', toBase: v => v / 1000, fromBase: v => v * 1000 },
    { label: 'Milligrams (mg)', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
    { label: 'Pounds (lb)', toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
    { label: 'Ounces (oz)', toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
    { label: 'Metric tons (t)', toBase: v => v * 1000, fromBase: v => v / 1000 },
    { label: 'Short tons (US)', toBase: v => v * 907.185, fromBase: v => v / 907.185 },
  ]},
  temperature: { name: 'Temperature', units: [
    { label: 'Celsius (°C)', toBase: v => v, fromBase: v => v },
    { label: 'Fahrenheit (°F)', toBase: v => (v - 32) * 5 / 9, fromBase: v => v * 9 / 5 + 32 },
    { label: 'Kelvin (K)', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
    { label: 'Rankine (°R)', toBase: v => (v - 491.67) * 5 / 9, fromBase: v => (v + 273.15) * 9 / 5 },
  ]},
  speed: { name: 'Speed', units: [
    { label: 'Meters/second (m/s)', toBase: v => v, fromBase: v => v },
    { label: 'Kilometers/hour (km/h)', toBase: v => v / 3.6, fromBase: v => v * 3.6 },
    { label: 'Miles/hour (mph)', toBase: v => v * 0.44704, fromBase: v => v / 0.44704 },
    { label: 'Knots (kn)', toBase: v => v * 0.514444, fromBase: v => v / 0.514444 },
    { label: 'Feet/second (ft/s)', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
    { label: 'Mach (at sea level)', toBase: v => v * 340.29, fromBase: v => v / 340.29 },
  ]},
};

interface UnitConverterProps {
  category?: string;
  initialFromIdx?: number;
  initialToIdx?: number;
  initialInput?: string;
}

export default function UnitConverter({
  category = 'length',
  initialFromIdx = 0,
  initialToIdx = 1,
  initialInput = '',
}: UnitConverterProps) {
  const cat = CATEGORIES[category] ?? CATEGORIES.length;
  const [fromIdx, setFromIdx] = useState(initialFromIdx);
  const [toIdx, setToIdx] = useState(initialToIdx);
  const [input, setInput] = useState(initialInput);
  const [result, setResult] = useState<string | null>(null);

  const convert = () => {
    const v = parseFloat(input);
    if (isNaN(v)) { setResult('Enter a valid number'); return; }
    const base = cat.units[fromIdx].toBase(v);
    const out = cat.units[toIdx].fromBase(base);
    setResult(parseFloat(out.toPrecision(10)).toString());
  };

  const swap = () => { setFromIdx(toIdx); setToIdx(fromIdx); setResult(null); };

  return (
    <div className="bg-white border border-outline-variant rounded-xl p-6 shadow-card space-y-4">
      <h2 className="font-headline text-lg font-bold text-on-surface">{cat.name} Converter</h2>
      <div>
        <label className="block text-xs font-semibold mb-1">Value</label>
        <input type="number" step="any" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && convert()}
          className="w-full border border-outline-variant rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
          placeholder="Enter value..." />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold mb-1">From</label>
          <select value={fromIdx} onChange={e => { setFromIdx(+e.target.value); setResult(null); }}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary">
            {cat.units.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
        <button onClick={swap} className="px-3 py-2 rounded-lg border border-outline-variant hover:bg-surface-container-low text-secondary font-bold" aria-label="Swap units">⇄</button>
        <div>
          <label className="block text-xs font-semibold mb-1">To</label>
          <select value={toIdx} onChange={e => { setToIdx(+e.target.value); setResult(null); }}
            className="w-full border border-outline-variant rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary">
            {cat.units.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
      </div>
      <button onClick={convert} className="w-full bg-secondary text-white font-semibold py-3 rounded-xl hover:bg-primary-container transition-colors">Convert</button>
      {result !== null && (
        <div className="bg-surface-container-low rounded-xl px-4 py-3 font-mono text-lg font-bold text-on-surface">
          {input} {cat.units[fromIdx].label} = {result} {cat.units[toIdx].label}
        </div>
      )}
    </div>
  );
}

export { CATEGORIES };
