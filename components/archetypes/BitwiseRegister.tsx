'use client';

import { useState, useCallback, useMemo } from 'react';

const BASES = ['hex', 'dec', 'oct', 'bin'] as const;
type Base = typeof BASES[number];

function parseInput(val: string, base: Base): number | null {
  try {
    const radix = { hex: 16, dec: 10, oct: 8, bin: 2 }[base];
    const cleaned = val.trim().toUpperCase().replace(/^0X|^0O|^0B/, '');
    const parsed = parseInt(cleaned, radix);
    return isNaN(parsed) ? null : parsed;
  } catch { return null; }
}

function formatOutput(val: number, base: Base): string {
  const unsigned = val >>> 0;
  switch (base) {
    case 'hex': return '0x' + unsigned.toString(16).toUpperCase().padStart(16, '0');
    case 'dec': return unsigned.toString(10);
    case 'oct': return '0o' + unsigned.toString(8).padStart(22, '0');
    case 'bin': return '0b' + unsigned.toString(2).padStart(64, '0').replace(/(.{8})/g, '$1 ');
  }
}

function formatSigned(val: number): string {
  if (val > 0x7FFFFFFF) return `−${(~val + 1) >>> 0} (two's complement)`;
  return val.toString();
}

interface BitwiseRegisterProps {
  initialValue?: string;
  initialBase?: Base;
  onChange?: (value: number) => void;
}

export default function BitwiseRegister({ initialValue = '', initialBase = 'dec', onChange }: BitwiseRegisterProps) {
  const [input, setInput] = useState(initialValue);
  const [activeBase, setActiveBase] = useState<Base>(initialBase);
  const [bits, setBits] = useState<string[]>(() => {
    const num = parseInput(initialValue, initialBase) ?? 0;
    return Array.from({ length: 64 }, (_, i) => ((num >>> (63 - i)) & 1) ? '1' : '0');
  });
  const [error, setError] = useState('');

  const updateAllFromBase = useCallback((base: Base, val: string) => {
    setError('');
    const num = parseInput(val, base);
    if (num === null) { setError('Invalid input for selected base'); return; }
    setActiveBase(base);
    setBits(Array.from({ length: 64 }, (_, i) => ((num >>> (63 - i)) & 1) ? '1' : '0'));
    onChange?.(num);
  }, [onChange]);

  const toggleBit = useCallback((pos: number) => {
    const current = parseInput(input, activeBase) ?? 0;
    const newVal = current ^ (1 << (63 - pos));
    setInput(formatOutput(newVal, activeBase));
    updateAllFromBase(activeBase, formatOutput(newVal, activeBase));
  }, [input, activeBase, updateAllFromBase]);

  const setBit = useCallback((pos: number, value: '0' | '1') => {
    const current = parseInput(input, activeBase) ?? 0;
    const mask = 1 << (63 - pos);
    const newVal = value === '1' ? (current | mask) : (current & ~mask);
    setInput(formatOutput(newVal, activeBase));
    updateAllFromBase(activeBase, formatOutput(newVal, activeBase));
  }, [input, activeBase, updateAllFromBase]);

  const bitwiseOp = useCallback((op: 'and' | 'or' | 'xor' | 'not' | 'shl' | 'shr' | 'sar') => {
    setError('');
    const a = parseInput(input, activeBase) ?? 0;
    let result: number;
    try {
      switch (op) {
        case 'and': result = a & 0xFFFFFFFF; break;
        case 'or': result = a | 0xFFFFFFFF; break;
        case 'xor': result = a ^ 0xFFFFFFFF; break;
        case 'not': result = ~a; break;
        case 'shl': result = (a << 1) >>> 0; break;
        case 'shr': result = (a >>> 1) >>> 0; break;
        case 'sar': result = a >> 1; break;
        default: return;
      }
      setInput(formatOutput(result, activeBase));
      updateAllFromBase(activeBase, formatOutput(result, activeBase));
    } catch { setError('Operation error'); }
  }, [input, activeBase, updateAllFromBase]);

  const num = parseInput(input, activeBase) ?? 0;
  const unsigned = num >>> 0;
  const signed = num | 0;

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-6 max-w-4xl">
      <h2 className="text-xl font-bold text-primary-container">64-Bit Programmer Calculator</h2>
      <p className="text-sm text-gray-500">Synchronized HEX, DEC, OCT, BIN with 64 clickable bit toggles.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {BASES.map(b => (
          <div key={b} className="bg-gray-50 rounded-xl p-4">
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1 tracking-wide">{b}</label>
            <input
              type="text"
              value={input ? formatOutput(num, b) : ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateAllFromBase(b, e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && updateAllFromBase(b, e.currentTarget.value)}
              className="w-full font-mono text-sm bg-white border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-secondary outline-none"
              placeholder={b === 'hex' ? '0x...' : b === 'bin' ? '0b...' : '...'}
            />
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>}

      <div className="border-t pt-4">
        <div className="flex items-center gap-4 mb-3 flex-wrap">
          <span className="text-sm font-semibold text-gray-700">Bit Toggles (63 → 0)</span>
          <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">Signed: {formatSigned(signed)}</span>
          <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">Unsigned: {unsigned}</span>
        </div>
        <div className="grid grid-cols-64 gap-0.5 font-mono text-xs" style={{ fontSize: '10px', lineHeight: '1.2' }}>
          {bits.map((bit, i) => (
            <button key={i} onClick={() => toggleBit(i)}
              className={`w-full h-8 border rounded transition-colors ${bit === '1' ? 'bg-secondary text-white border-secondary' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}
              style={{ minWidth: '12px' }}
              aria-label={`Bit ${63 - i}: ${bit}`}
            >
              {bit}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-8 gap-1 text-xs text-gray-500">
          {[56, 48, 40, 32, 24, 16, 8, 0].map(b => <span key={b} className="text-center w-full">{b}-{b+7}</span>)}
        </div>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold text-gray-700 mb-3">Bitwise Operations</h3>
        <div className="flex flex-wrap gap-2">
          {(['and', 'or', 'xor', 'not', 'shl', 'shr', 'sar'] as const).map(op => (
            <button key={op} onClick={() => bitwiseOp(op)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 transition-colors"
            >{op.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </div>
  );
}