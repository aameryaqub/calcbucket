'use client';
import { useState } from 'react';

interface Complex { r: number; i: number }

function parse(s: string): Complex | null {
  s = s.trim().replace(/\s+/g, '');
  // forms: a, bi, a+bi, a-bi
  const full = s.match(/^([+-]?\d*\.?\d+)([+-]\d*\.?\d+)i$/);
  if (full) return { r: parseFloat(full[1]), i: parseFloat(full[2]) };
  const imgOnly = s.match(/^([+-]?\d*\.?\d+)i$/);
  if (imgOnly) return { r: 0, i: parseFloat(imgOnly[1]) };
  const realOnly = s.match(/^([+-]?\d*\.?\d+)$/);
  if (realOnly) return { r: parseFloat(realOnly[1]), i: 0 };
  return null;
}

function fmt(c: Complex): string {
  const r = +c.r.toFixed(10);
  const i = +c.i.toFixed(10);
  if (i === 0) return `${r}`;
  if (r === 0) return `${i}i`;
  return `${r} ${i < 0 ? '-' : '+'} ${Math.abs(i)}i`;
}

function add(a: Complex, b: Complex): Complex { return { r: a.r + b.r, i: a.i + b.i }; }
function sub(a: Complex, b: Complex): Complex { return { r: a.r - b.r, i: a.i - b.i }; }
function mul(a: Complex, b: Complex): Complex { return { r: a.r * b.r - a.i * b.i, i: a.r * b.i + a.i * b.r }; }
function div(a: Complex, b: Complex): Complex {
  const denom = b.r * b.r + b.i * b.i;
  if (denom === 0) throw new Error('Division by zero');
  return { r: (a.r * b.r + a.i * b.i) / denom, i: (a.i * b.r - a.r * b.i) / denom };
}
function modulus(a: Complex): number { return Math.sqrt(a.r * a.r + a.i * a.i); }
function argument(a: Complex): number { return Math.atan2(a.i, a.r); }
function conjugate(a: Complex): Complex { return { r: a.r, i: -a.i }; }

const OPS = ['add', 'subtract', 'multiply', 'divide', 'modulus', 'argument', 'conjugate'] as const;
type Op = typeof OPS[number];

export default function ComplexNumberSolver() {
  const [a, setA] = useState('3+4i');
  const [b, setB] = useState('1-2i');
  const [op, setOp] = useState<Op>('add');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  function calculate() {
    setError(''); setResult('');
    const ca = parse(a);
    if (!ca) { setError('Invalid first complex number. Use form: a+bi'); return; }
    try {
      let res: string;
      if (op === 'modulus') { res = `|z| = ${modulus(ca).toFixed(8)}`; }
      else if (op === 'argument') { res = `arg(z) = ${argument(ca).toFixed(8)} rad (${(argument(ca) * 180 / Math.PI).toFixed(4)}°)`; }
      else if (op === 'conjugate') { res = `z̄ = ${fmt(conjugate(ca))}`; }
      else {
        const cb = parse(b);
        if (!cb) { setError('Invalid second complex number. Use form: a+bi'); return; }
        const fns = { add, subtract: sub, multiply: mul, divide: div };
        res = fmt(fns[op as keyof typeof fns](ca, cb));
      }
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Calculation error');
    }
  }

  const needsB = !['modulus', 'argument', 'conjugate'].includes(op);

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-xl font-bold text-primary-container">Complex Number Calculator</h2>
      <p className="text-sm text-gray-500">Enter numbers as: <code className="bg-gray-100 px-1 rounded">a+bi</code> e.g. <code className="bg-gray-100 px-1 rounded">3+4i</code>, <code className="bg-gray-100 px-1 rounded">-2i</code>, <code className="bg-gray-100 px-1 rounded">5</code></p>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">z₁</label>
        <input value={a} onChange={e => setA(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
          placeholder="e.g. 3+4i" />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Operation</label>
        <select value={op} onChange={e => setOp(e.target.value as Op)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-secondary outline-none">
          <option value="add">z₁ + z₂</option>
          <option value="subtract">z₁ − z₂</option>
          <option value="multiply">z₁ × z₂</option>
          <option value="divide">z₁ ÷ z₂</option>
          <option value="modulus">|z₁| Modulus</option>
          <option value="argument">arg(z₁) Argument</option>
          <option value="conjugate">z̄₁ Conjugate</option>
        </select>
      </div>

      {needsB && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">z₂</label>
          <input value={b} onChange={e => setB(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono focus:ring-2 focus:ring-secondary focus:border-secondary outline-none"
            placeholder="e.g. 1-2i" />
        </div>
      )}

      <button onClick={calculate}
        className="w-full bg-secondary text-white font-semibold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">
        Calculate
      </button>

      {result && (
        <div className="bg-surface border border-secondary/30 rounded-lg p-4">
          <p className="text-sm text-gray-500 mb-1">Result</p>
          <p className="font-mono text-xl font-bold text-secondary">{result}</p>
        </div>
      )}
      {error && (
        <div className="bg-error-container/30 border border-error-container rounded-lg p-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}
    </div>
  );
}
