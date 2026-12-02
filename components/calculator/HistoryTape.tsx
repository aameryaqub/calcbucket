'use client';

import React from 'react';
import { History, Download, Trash2, RotateCcw } from 'lucide-react';

export interface HistoryEntry {
  id: string;
  expression: string;
  result: string;
  timestamp: string;
}

interface HistoryTapeProps {
  entries: HistoryEntry[];
  onRecall: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export const HistoryTape: React.FC<HistoryTapeProps> = ({
  entries,
  onRecall,
  onClear,
}) => {
  const handleExportCSV = () => {
    if (entries.length === 0) return;
    const header = 'Timestamp,Expression,Result\n';
    const rows = entries
      .map((e) => `"${e.timestamp}","${e.expression.replace(/"/g, '""')}","${e.result.replace(/"/g, '""')}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `calcbucket-history-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-card p-4 sm:p-5 flex flex-col border border-outline-variant/40">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30 mb-3">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-secondary" />
          <h2 className="font-headline font-bold text-sm sm:text-base text-primary">
            Calculation History
          </h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={entries.length === 0}
            className="p-1.5 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors disabled:opacity-40"
            title="Export CSV audit log"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={entries.length === 0}
            className="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-surface-container-low transition-colors disabled:opacity-40"
            title="Clear history tape"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tape Entries List */}
      <div className="flex flex-col gap-2 max-h-[280px] overflow-y-auto pr-1">
        {entries.length === 0 ? (
          <div className="py-8 text-center text-on-surface-variant/70 text-xs font-sans">
            No calculations saved yet.
            <br />
            Evaluated expressions appear here.
          </div>
        ) : (
          entries.map((item) => (
            <div
              key={item.id}
              onClick={() => onRecall(item)}
              className="p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-all cursor-pointer group flex flex-col gap-1 border border-outline-variant/20"
              title="Click to recall this expression into calculator"
            >
              <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-mono">
                <span className="truncate max-w-[200px]">{item.expression}</span>
                <span className="text-secondary opacity-0 group-hover:opacity-100 font-semibold transition-opacity flex items-center gap-0.5 text-[10px]">
                  Recall <RotateCcw className="w-2.5 h-2.5 ml-0.5" />
                </span>
              </div>
              <div className="text-right font-mono text-sm font-bold text-primary">
                = {item.result}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-3 pt-3 border-t border-outline-variant/30 flex items-center justify-between text-on-surface-variant text-[11px] font-mono">
        <span>{entries.length} evaluations saved</span>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={handleExportCSV}
            className="text-secondary hover:underline font-semibold"
          >
            Export Full Audit
          </button>
        )}
      </div>
    </div>
  );
};
