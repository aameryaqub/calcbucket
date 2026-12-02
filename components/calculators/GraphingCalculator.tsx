'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { sample, findRoots, type SamplePoint } from '@/lib/engine';

const COLORS = ['#1674d1', '#ba1a1a', '#16a085', '#7c3aed', '#ea580c'];
const DEFAULT_FUNCS = ['x^2 - 4', 'sin(x)', ''];
const SAMPLE_COUNT = 500;

interface FuncInput {
  expr: string;
  color: string;
  visible: boolean;
}

interface ViewState {
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
}

const INITIAL_VIEW: ViewState = { xmin: -10, xmax: 10, ymin: -10, ymax: 10 };

export default function GraphingCalculator() {
  const [funcs, setFuncs] = useState<FuncInput[]>(
    DEFAULT_FUNCS.map((expr, i) => ({ expr, color: COLORS[i], visible: !!expr }))
  );
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);
  const [dragging, setDragging] = useState<{ startX: number; startY: number; startView: ViewState } | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; funcIdx: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootsRef = useRef<number[]>([]);

  // Compute roots for visible functions
  useEffect(() => {
    const allRoots: number[] = [];
    funcs.forEach((f, i) => {
      if (f.expr.trim() && f.visible) {
        const roots = findRoots(f.expr, view.xmin, view.xmax, SAMPLE_COUNT, 3);
        allRoots.push(...roots);
      }
    });
    rootsRef.current = allRoots.slice(0, 3);
  }, [funcs, view.xmin, view.xmax]);

  const screenToWorld = useCallback((sx: number, sy: number, canvas: HTMLCanvasElement) => {
    const x = view.xmin + (sx / canvas.width) * (view.xmax - view.xmin);
    const y = view.ymax - (sy / canvas.height) * (view.ymax - view.ymin);
    return { x, y };
  }, [view]);

  const worldToScreen = useCallback((x: number, y: number, canvas: HTMLCanvasElement) => {
    const sx = ((x - view.xmin) / (view.xmax - view.xmin)) * canvas.width;
    const sy = ((view.ymax - y) / (view.ymax - view.ymin)) * canvas.height;
    return { sx, sy };
  }, [view]);

  const drawAxes = useCallback((ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const { sx: zeroX, sy: zeroY } = worldToScreen(0, 0, canvas);

    ctx.strokeStyle = '#c1ddfb';
    ctx.lineWidth = 1;

    const xStep = Math.pow(10, Math.floor(Math.log10((view.xmax - view.xmin) / 10))) || 1;
    const xStart = Math.ceil(view.xmin / xStep) * xStep;
    for (let x = xStart; x <= view.xmax; x += xStep) {
      const { sx } = worldToScreen(x, 0, canvas);
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, canvas.height);
      ctx.stroke();
      if (x !== 0 || (zeroX >= 0 && zeroX <= canvas.width)) {
        ctx.fillStyle = '#486581';
        ctx.font = '10px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(x.toFixed(xStep < 1 ? 1 : 0), sx, zeroY > 0 ? zeroY - 4 : canvas.height - 4);
      }
    }

    const yStep = Math.pow(10, Math.floor(Math.log10((view.ymax - view.ymin) / 10))) || 1;
    const yStart = Math.ceil(view.ymin / yStep) * yStep;
    for (let y = yStart; y <= view.ymax; y += yStep) {
      const { sy } = worldToScreen(0, y, canvas);
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(canvas.width, sy);
      ctx.stroke();
      if (y !== 0 || (zeroY >= 0 && zeroY <= canvas.height)) {
        ctx.fillStyle = '#486581';
        ctx.font = '10px system-ui';
        ctx.textAlign = 'right';
        ctx.fillText(y.toFixed(yStep < 1 ? 1 : 0), zeroX > 0 ? zeroX - 4 : canvas.width - 4, sy + 3);
      }
    }

    ctx.strokeStyle = '#102a43';
    ctx.lineWidth = 2;
    if (view.ymin <= 0 && view.ymax >= 0) {
      ctx.beginPath();
      ctx.moveTo(0, zeroY);
      ctx.lineTo(canvas.width, zeroY);
      ctx.stroke();
    }
    if (view.xmin <= 0 && view.xmax >= 0) {
      ctx.beginPath();
      ctx.moveTo(zeroX, 0);
      ctx.lineTo(zeroX, canvas.height);
      ctx.stroke();
    }
  }, [view, worldToScreen]);

  const drawFunction = useCallback((
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    points: SamplePoint[],
    color: string
  ) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    let pathStarted = false;
    ctx.beginPath();

    points.forEach(p => {
      if (p.y === null) {
        if (pathStarted) {
          ctx.stroke();
          ctx.beginPath();
          pathStarted = false;
        }
        return;
      }
      const { sx, sy } = worldToScreen(p.x, p.y, canvas);
      if (!pathStarted) {
        ctx.moveTo(sx, sy);
        pathStarted = true;
      } else {
        ctx.lineTo(sx, sy);
      }
    });
    if (pathStarted) ctx.stroke();
  }, [worldToScreen]);

  const drawRoots = useCallback((
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement
  ) => {
    rootsRef.current.forEach((rootX, i) => {
      const { sx, sy } = worldToScreen(rootX, 0, canvas);
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = 'bold 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`${i + 1}`, sx, sy + 4);
    });
  }, [worldToScreen]);

  const drawHover = useCallback((
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement
  ) => {
    if (!hoveredPoint) return;
    const { sx, sy } = worldToScreen(hoveredPoint.x, hoveredPoint.y, canvas);
    ctx.fillStyle = COLORS[hoveredPoint.funcIdx];
    ctx.beginPath();
    ctx.arc(sx, sy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [worldToScreen, hoveredPoint]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${canvas.clientWidth}px`;
    canvas.style.height = `${canvas.clientHeight}px`;

    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    drawAxes(ctx, canvas);

    funcs.forEach((f, i) => {
      if (!f.expr.trim() || !f.visible) return;
      const points = sample(f.expr, view.xmin, view.xmax, SAMPLE_COUNT);
      drawFunction(ctx, canvas, points, f.color);
    });

    drawRoots(ctx, canvas);
    drawHover(ctx, canvas);
  }, [view, funcs, drawAxes, drawFunction, drawRoots, drawHover]);

  useEffect(() => {
    render();
  }, [render]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    setDragging({ startX: sx, startY: sy, startView: { ...view } });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (dragging) {
      const dx = (dragging.startX - sx) / canvas.clientWidth * (view.xmax - view.xmin);
      const dy = (sy - dragging.startY) / canvas.clientHeight * (view.ymax - view.ymin);
      setView({
        xmin: dragging.startView.xmin + dx,
        xmax: dragging.startView.xmax + dx,
        ymin: dragging.startView.ymin + dy,
        ymax: dragging.startView.ymax + dy,
      });
    } else {
      let best: { x: number; y: number; funcIdx: number; dist: number } | null = null;
      for (let i = 0; i < funcs.length; i++) {
        const f = funcs[i];
        if (!f.expr.trim() || !f.visible) continue;
        const points = sample(f.expr, view.xmin, view.xmax, SAMPLE_COUNT);
        for (const p of points) {
          if (p.y === null) continue;
          const { sx: psx, sy: psy } = worldToScreen(p.x, p.y, canvas);
          const dist = Math.hypot(psx - sx, psy - sy);
          if (dist < 20 && (!best || dist < best.dist)) {
            best = { x: p.x, y: p.y, funcIdx: i, dist };
          }
        }
      }
      setHoveredPoint(best ? { x: best.x, y: best.y, funcIdx: best.funcIdx } : null);
    }
  };

  const handleMouseUp = () => setDragging(null);
  const handleMouseLeave = () => {
    setDragging(null);
    setHoveredPoint(null);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const { x: wx, y: wy } = screenToWorld(sx, sy, canvas);

    const zoomFactor = e.deltaY > 0 ? 1.15 : 1 / 1.15;
    setView({
      xmin: wx - (wx - view.xmin) * zoomFactor,
      xmax: wx + (view.xmax - wx) * zoomFactor,
      ymin: wy - (wy - view.ymin) * zoomFactor,
      ymax: wy + (view.ymax - wy) * zoomFactor,
    });
  };

  const handleReset = () => setView(INITIAL_VIEW);

  const handleFuncChange = (idx: number, expr: string) => {
    setFuncs(prev => prev.map((f, i) => i === idx ? { ...f, expr, visible: !!expr.trim() } : f));
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-6 max-w-5xl">
      <h2 className="text-xl font-bold text-primary-container">2D Graphing Calculator</h2>
      <p className="text-sm text-gray-500">
        Enter up to 3 functions of x. Drag to pan, scroll to zoom. Roots (x-intercepts) marked automatically.
      </p>

      <div className="space-y-3" role="group" aria-label="Function inputs">
        {funcs.map((f, i) => (
          <div key={i} className="flex items-center gap-3">
            <label htmlFor={`func-${i}`} className="w-8 text-center font-mono text-lg font-bold"
              style={{ color: f.color }}>{String.fromCharCode(102 + i)}(x)</label>
            <input
              id={`func-${i}`}
              type="text"
              value={f.expr}
              onChange={e => handleFuncChange(i, e.target.value)}
              placeholder={i === 0 ? 'x^2 - 4' : i === 1 ? 'sin(x)' : 'e.g. 2*x + 1'}
              className="flex-1 font-mono text-sm bg-white border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-secondary outline-none"
              style={{ borderColor: f.color }}
              aria-label={`Function ${String.fromCharCode(102 + i)}(x)`}
            />
            <button
              type="button"
              onClick={() => handleFuncChange(i, '')}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition-colors"
              aria-label={`Clear function ${String.fromCharCode(102 + i)}`}
            >✕</button>
          </div>
        ))}
      </div>

      <div className="relative" style={{ touchAction: 'none' }}>
        <canvas
          ref={canvasRef}
          className="w-full aspect-video bg-white border border-outline-variant rounded-xl cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onWheel={handleWheel}
          tabIndex={0}
          role="img"
          aria-label="Interactive function graph"
        />
        {hoveredPoint && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm border border-outline-variant rounded-lg px-3 py-1.5 text-xs font-mono pointer-events-none"
            style={{ borderColor: COLORS[hoveredPoint.funcIdx] }}>
            {String.fromCharCode(102 + hoveredPoint.funcIdx)}(x) = {hoveredPoint.y.toFixed(4)} at x = {hoveredPoint.x.toFixed(4)}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-medium hover:bg-surface-container-low transition-colors"
        >
          Reset View
        </button>
        <div className="flex-1"></div>
        <div className="text-sm text-gray-600 font-mono">
          x ∈ [{view.xmin.toFixed(2)}, {view.xmax.toFixed(2)}]  y ∈ [{view.ymin.toFixed(2)}, {view.ymax.toFixed(2)}]
        </div>
      </div>

      {rootsRef.current.length > 0 && (
        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
          <h3 className="font-semibold text-on-surface mb-3">Roots in View (x-intercepts)</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            {rootsRef.current.map((root, i) => (
              <li key={i} className="flex items-center gap-2 px-3 py-2 bg-white border border-outline-variant rounded-lg"
                style={{ borderLeftColor: COLORS[i % COLORS.length], borderLeftWidth: 3 }}>
                <span className="font-mono" style={{ color: COLORS[i % COLORS.length] }}>
                  x = {root.toFixed(6)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}