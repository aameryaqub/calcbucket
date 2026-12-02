'use client';

import { useState, useCallback } from 'react';

interface MatrixGridProps {
  rows?: number;
  cols?: number;
  initialData?: number[][];
  onDataChange?: (data: number[][]) => void;
  onOperation?: (op: string, result: number[][] | null) => void;
  readOnly?: boolean;
}

export default function MatrixGrid({
  rows = 3,
  cols = 3,
  initialData,
  onDataChange,
  onOperation,
  readOnly = false,
}: MatrixGridProps) {
  const [data, setData] = useState<number[][]>(() => {
    if (initialData) return initialData;
    return Array(rows).fill(0).map(() => Array(cols).fill(0));
  });
  const [error, setError] = useState<string | null>(null);

  const handleChange = useCallback((r: number, c: number, value: string) => {
    const num = parseFloat(value);
    if (isNaN(num) && value !== '' && value !== '-') return;
    const newData = data.map((row, i) => row.map((val, j) => i === r && j === c ? (value === '' || value === '-' ? 0 : num) : val));
    setData(newData);
    onDataChange?.(newData);
  }, [data, onDataChange]);

  const handleAddRow = useCallback(() => {
    setData(prev => [...prev, Array(prev[0].length).fill(0)]);
  }, []);

  const handleAddCol = useCallback(() => {
    setData(prev => prev.map(row => [...row, 0]));
  }, []);

  const handleRemoveRow = useCallback(() => {
    if (data.length <= 1) return;
    setData(prev => prev.slice(0, -1));
  }, [data.length]);

  const handleRemoveCol = useCallback(() => {
    if (data[0].length <= 1) return;
    setData(prev => prev.map(row => row.slice(0, -1)));
  }, [data[0].length]);

  const runOperation = useCallback((op: string) => {
    setError(null);
    try {
      const matrix = data;
      const r = matrix.length;
      const c = matrix[0].length;
      let result: number[][] | null = null;

      if (op === 'det') {
        if (r !== c) throw new Error('Matrix must be square');
        result = [[determinant(matrix)]];
      } else if (op === 'inv') {
        if (r !== c) throw new Error('Matrix must be square');
        result = inverse(matrix);
      } else if (op === 'rref') {
        result = rref(matrix);
      } else if (op === 'transpose') {
        result = transpose(matrix);
      }

      onOperation?.(op, result);
    } catch (e: any) {
      setError(e.message);
    }
  }, [data, onOperation]);

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4 max-w-3xl">
      <h2 className="text-xl font-bold text-primary-container">Matrix Editor</h2>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={handleAddRow} disabled={readOnly} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 disabled:opacity-50">+ Row</button>
        <button onClick={handleAddCol} disabled={readOnly} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 disabled:opacity-50">+ Col</button>
        <button onClick={handleRemoveRow} disabled={readOnly || data.length <= 1} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 disabled:opacity-50">− Row</button>
        <button onClick={handleRemoveCol} disabled={readOnly || data[0].length <= 1} className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 disabled:opacity-50">− Col</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-auto border-collapse">
          <tbody>
            {data.map((row, r) => (
              <tr key={r}>
                {row.map((val, c) => (
                  <td key={c} className="p-1">
                    <input
                      type="text"
                      value={val.toString()}
                      onChange={e => handleChange(r, c, e.target.value)}
                      disabled={readOnly}
                      className="w-20 font-mono text-sm text-center bg-white border border-gray-300 rounded focus:ring-2 focus:ring-secondary outline-none"
                      aria-label={`Row ${r + 1}, Col ${c + 1}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => runOperation('det')} disabled={readOnly || data.length !== data[0].length} className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium hover:bg-surface-container-low transition-colors disabled:opacity-50">Determinant</button>
        <button onClick={() => runOperation('inv')} disabled={readOnly || data.length !== data[0].length} className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium hover:bg-surface-container-low transition-colors disabled:opacity-50">Inverse</button>
        <button onClick={() => runOperation('rref')} disabled={readOnly} className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium hover:bg-surface-container-low transition-colors disabled:opacity-50">RREF</button>
        <button onClick={() => runOperation('transpose')} disabled={readOnly} className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium hover:bg-surface-container-low transition-colors disabled:opacity-50">Transpose</button>
      </div>

      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded-lg">{error}</p>}
    </div>
  );
}

function determinant(m: number[][]): number {
  const n = m.length;
  if (n === 1) return m[0][0];
  if (n === 2) return m[0][0] * m[1][1] - m[0][1] * m[1][0];
  let det = 0;
  for (let j = 0; j < n; j++) {
    const minor = m.slice(1).map(row => row.filter((_, i) => i !== j));
    det += (j % 2 === 0 ? 1 : -1) * m[0][j] * determinant(minor);
  }
  return det;
}

function transpose(m: number[][]): number[][] {
  return m[0].map((_, i) => m.map(row => row[i]));
}

function inverse(m: number[][]): number[][] | null {
  const n = m.length;
  const aug = m.map((row, i) => [...row, ...Array(n).fill(0).map((_, j) => i === j ? 1 : 0)]);
  for (let i = 0; i < n; i++) {
    let pivot = i;
    while (pivot < n && aug[pivot][i] === 0) pivot++;
    if (pivot === n) return null;
    if (pivot !== i) [aug[i], aug[pivot]] = [aug[pivot], aug[i]];
    const pv = aug[i][i];
    for (let j = 0; j < 2 * n; j++) aug[i][j] /= pv;
    for (let k = 0; k < n; k++) {
      if (k === i) continue;
      const factor = aug[k][i];
      for (let j = 0; j < 2 * n; j++) aug[k][j] -= factor * aug[i][j];
    }
  }
  return aug.map(row => row.slice(n));
}

function rref(m: number[][]): number[][] {
  const res = m.map(row => [...row]);
  const rows = res.length, cols = res[0].length;
  let row = 0;
  for (let col = 0; col < cols && row < rows; col++) {
    let pivot = row;
    while (pivot < rows && res[pivot][col] === 0) pivot++;
    if (pivot === rows) continue;
    [res[row], res[pivot]] = [res[pivot], res[row]];
    const pv = res[row][col];
    for (let j = 0; j < cols; j++) res[row][j] /= pv;
    for (let i = 0; i < rows; i++) {
      if (i === row) continue;
      const factor = res[i][col];
      for (let j = 0; j < cols; j++) res[i][j] -= factor * res[row][j];
    }
    row++;
  }
  return res;
}