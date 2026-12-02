'use client';
import { useState } from 'react';

type MatrixOp = 'det' | 'inverse' | 'rref' | 'eigen' | 'multiply' | 'add' | 'subtract' | 'transpose';

interface Matrix {
  rows: number;
  cols: number;
  data: number[][];
}

function createMatrix(rows: number, cols: number): Matrix {
  return { rows, cols, data: Array(rows).fill(0).map(() => Array(cols).fill(0)) };
}

function parseMatrix(text: string): Matrix | null {
  try {
    const lines = text.trim().split('\n').filter(l => l.trim());
    const data = lines.map(l => l.trim().split(/\s+/).map(Number));
    if (data.some(row => row.some(isNaN))) return null;
    const cols = data[0]?.length ?? 0;
    if (data.some(row => row.length !== cols)) return null;
    return { rows: data.length, cols, data };
  } catch { return null; }
}

function matrixToString(m: Matrix): string {
  return m.data.map(row => row.map(v => v.toFixed(4).replace(/\.?0+$/, '')).join('  ')).join('\n');
}

function det(m: Matrix): number {
  if (m.rows !== m.cols) return NaN;
  const n = m.rows;
  if (n === 1) return m.data[0][0];
  if (n === 2) return m.data[0][0] * m.data[1][1] - m.data[0][1] * m.data[1][0];
  let detVal = 0;
  for (let j = 0; j < n; j++) {
    const minor = createMatrix(n - 1, n - 1);
    for (let r = 1; r < n; r++) {
      let c2 = 0;
      for (let c = 0; c < n; c++) {
        if (c === j) continue;
        minor.data[r - 1][c2++] = m.data[r][c];
      }
    }
    detVal += (j % 2 === 0 ? 1 : -1) * m.data[0][j] * det(minor);
  }
  return detVal;
}

function inverse(m: Matrix): Matrix | null {
  if (m.rows !== m.cols) return null;
  const n = m.rows;
  const detVal = det(m);
  if (detVal === 0) return null;
  const aug = createMatrix(n, 2 * n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) aug.data[i][j] = m.data[i][j];
    aug.data[i][n + i] = 1;
  }
  for (let i = 0; i < n; i++) {
    let pivot = i;
    while (pivot < n && aug.data[pivot][i] === 0) pivot++;
    if (pivot === n) return null;
    if (pivot !== i) [aug.data[i], aug.data[pivot]] = [aug.data[pivot], aug.data[i]];
    const pv = aug.data[i][i];
    for (let j = 0; j < 2 * n; j++) aug.data[i][j] /= pv;
    for (let k = 0; k < n; k++) {
      if (k === i) continue;
      const factor = aug.data[k][i];
      for (let j = 0; j < 2 * n; j++) aug.data[k][j] -= factor * aug.data[i][j];
    }
  }
  const inv = createMatrix(n, n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) inv.data[i][j] = aug.data[i][n + j];
  return inv;
}

function rref(m: Matrix): Matrix {
  const res = { rows: m.rows, cols: m.cols, data: m.data.map(row => [...row]) };
  let row = 0;
  for (let col = 0; col < res.cols && row < res.rows; col++) {
    let pivot = row;
    while (pivot < res.rows && res.data[pivot][col] === 0) pivot++;
    if (pivot === res.rows) continue;
    [res.data[row], res.data[pivot]] = [res.data[pivot], res.data[row]];
    const pv = res.data[row][col];
    for (let j = 0; j < res.cols; j++) res.data[row][j] /= pv;
    for (let i = 0; i < res.rows; i++) {
      if (i === row) continue;
      const factor = res.data[i][col];
      for (let j = 0; j < res.cols; j++) res.data[i][j] -= factor * res.data[row][j];
    }
    row++;
  }
  return res;
}

function multiply(a: Matrix, b: Matrix): Matrix | null {
  if (a.cols !== b.rows) return null;
  const res = createMatrix(a.rows, b.cols);
  for (let i = 0; i < a.rows; i++) {
    for (let j = 0; j < b.cols; j++) {
      let sum = 0;
      for (let k = 0; k < a.cols; k++) sum += a.data[i][k] * b.data[k][j];
      res.data[i][j] = sum;
    }
  }
  return res;
}

function add(a: Matrix, b: Matrix): Matrix | null {
  if (a.rows !== b.rows || a.cols !== b.cols) return null;
  const res = createMatrix(a.rows, a.cols);
  for (let i = 0; i < a.rows; i++) for (let j = 0; j < a.cols; j++) res.data[i][j] = a.data[i][j] + b.data[i][j];
  return res;
}

function subtract(a: Matrix, b: Matrix): Matrix | null {
  if (a.rows !== b.rows || a.cols !== b.cols) return null;
  const res = createMatrix(a.rows, a.cols);
  for (let i = 0; i < a.rows; i++) for (let j = 0; j < a.cols; j++) res.data[i][j] = a.data[i][j] - b.data[i][j];
  return res;
}

function transpose(m: Matrix): Matrix {
  const res = createMatrix(m.cols, m.rows);
  for (let i = 0; i < m.rows; i++) for (let j = 0; j < m.cols; j++) res.data[j][i] = m.data[i][j];
  return res;
}

function eigenvalues(m: Matrix): { values: number[]; vectors: Matrix[] } | null {
  if (m.rows !== m.cols || m.rows > 3) return null;
  if (m.rows === 2) {
    const a = m.data[0][0], b = m.data[0][1], c = m.data[1][0], d = m.data[1][1];
    const trace = a + d;
    const detVal = a * d - b * c;
    const disc = trace * trace - 4 * detVal;
    if (disc < 0) return null;
    const l1 = (trace + Math.sqrt(disc)) / 2;
    const l2 = (trace - Math.sqrt(disc)) / 2;
    const v1 = createMatrix(2, 1); v1.data[0][0] = b; v1.data[1][0] = l1 - a;
    const v2 = createMatrix(2, 1); v2.data[0][0] = b; v2.data[1][0] = l2 - a;
    return { values: [l1, l2], vectors: [v1, v2] };
  }
  return null;
}

export default function MatrixCalculator() {
  const [op, setOp] = useState<MatrixOp>('det');
  const [aText, setAText] = useState('1 2\n3 4');
  const [bText, setBText] = useState('5 6\n7 8');
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState('');

  const selected = OPS.find(o => o.id === op)!;
  const needsB = selected.needsB;
  const squareOnly = selected.square;
  const size2Only = 'size2' in selected && selected.size2;

  function compute() {
    setError(''); setResult('');
    const A = parseMatrix(aText);
    if (!A) { setError('Invalid matrix A. Use rows separated by newlines, values by spaces.'); return; }
    if (squareOnly && A.rows !== A.cols) { setError('Matrix must be square.'); return; }
    if (size2Only && (A.rows !== 2 || A.cols !== 2)) { setError('Eigenvalues require a 2×2 matrix.'); return; }

    let B: Matrix | null = null;
    if (needsB) {
      B = parseMatrix(bText);
      if (!B) { setError('Invalid matrix B.'); return; }
    }

    try {
      let out = '';
      if (op === 'det') out = `det(A) = ${det(A).toFixed(6).replace(/\.?0+$/, '')}`;
      else if (op === 'inverse') { const inv = inverse(A); out = inv ? 'A⁻¹ =\n' + matrixToString(inv) : 'Singular matrix (det = 0)'; }
      else if (op === 'rref') out = 'RREF(A) =\n' + matrixToString(rref(A));
      else if (op === 'eigen') { const eig = eigenvalues(A); out = eig ? `λ₁ = ${eig.values[0].toFixed(4)}, λ₂ = ${eig.values[1].toFixed(4)}` : 'Complex eigenvalues or error'; }
      else if (op === 'multiply') { const m = multiply(A, B!); out = m ? 'A × B =\n' + matrixToString(m) : 'Incompatible dimensions'; }
      else if (op === 'add') { const m = add(A, B!); out = m ? 'A + B =\n' + matrixToString(m) : 'Dimension mismatch'; }
      else if (op === 'subtract') { const m = subtract(A, B!); out = m ? 'A − B =\n' + matrixToString(m) : 'Dimension mismatch'; }
      else if (op === 'transpose') out = 'Aᵀ =\n' + matrixToString(transpose(A));
      setResult(out);
    } catch { setError('Calculation error'); }
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-2xl">
      <h2 className="text-xl font-bold text-primary-container">Matrix & Linear Algebra Calculator</h2>
      <p className="text-sm text-gray-500">Enter matrices with rows on new lines, values separated by spaces.</p>

      <div className="flex gap-2 flex-wrap mb-2">
        {OPS.map(o => (
          <button key={o.id} onClick={() => setOp(o.id as MatrixOp)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${op === o.id ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >{o.label}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Matrix A ({selected.square ? 'square' : 'm×n'})</label>
          <textarea value={aText} onChange={e => setAText(e.target.value)} rows={6}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm focus:ring-2 focus:ring-secondary outline-none resize-none"
            placeholder="1 2\n3 4" />
        </div>
        {needsB && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Matrix B</label>
            <textarea value={bText} onChange={e => setBText(e.target.value)} rows={6}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono text-sm focus:ring-2 focus:ring-secondary outline-none resize-none"
              placeholder="5 6\n7 8" />
          </div>
        )}
      </div>

      <button onClick={compute} className="w-full bg-secondary text-white font-semibold py-2.5 rounded-lg hover:bg-secondary/90 transition-colors">Calculate</button>

      {result && <pre className="bg-surface border border-secondary/30 rounded-lg p-4 font-mono text-lg whitespace-pre-wrap overflow-x-auto">{result}</pre>}
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>}

      <div className="border-t pt-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Examples:</p>
        <div className="grid grid-cols-1 gap-1 text-xs">
          <code className="bg-gray-50 px-2 py-1 rounded block">2×2: 1 2\n3 4</code>
          <code className="bg-gray-50 px-2 py-1 rounded block">3×3: 1 2 3\n4 5 6\n7 8 9</code>
        </div>
      </div>
    </div>
  );
}

const OPS = [
  { id: 'det', label: 'Determinant', needsB: false, square: true },
  { id: 'inverse', label: 'Inverse', needsB: false, square: true },
  { id: 'rref', label: 'RREF', needsB: false, square: false },
  { id: 'eigen', label: 'Eigenvalues (2×2)', needsB: false, square: true, size2: true },
  { id: 'multiply', label: 'A × B', needsB: true, square: false },
  { id: 'add', label: 'A + B', needsB: true, square: false },
  { id: 'subtract', label: 'A − B', needsB: true, square: false },
  { id: 'transpose', label: 'Transpose', needsB: false, square: false },
] as const;