/**
 * Calcbucket Trigonometry Calculator - UI Controller
 * Handles all interactions for trigonometry.html using Decimal.js 32-digit precision.
 * Features: exact symbolic outputs for special angles, asymptote handling,
 * right-triangle solver, step-by-step KaTeX derivations.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const engine = new CalcEngine();
  const stepSolver = new StepSolver(engine);

  let expression = '';
  let lastResult = null;
  let isShiftActive = false;
  let isAlphaActive = false;
  let soundEnabled = true;
  let currentTheme = 'dark';
  let history = JSON.parse(localStorage.getItem('calcbucket_trig_history') || '[]');
  let triangleSolveSteps = [];

  const displayExpr = document.getElementById('display-expr');
  const displayResult = document.getElementById('display-result');
  const displayModeBadge = document.getElementById('display-mode-badge');
  const displayShiftBadge = document.getElementById('display-shift-badge');
  const displayAlphaBadge = document.getElementById('display-alpha-badge');
  const angleToggleBtn = document.getElementById('btn-angle-toggle');
  const themeToggleBtn = document.getElementById('btn-theme-toggle');
  const soundToggleBtn = document.getElementById('btn-sound-toggle');
  const shareBtn = document.getElementById('btn-share');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('btn-clear-history');
  const stepsContainer = document.getElementById('steps-content');
  const stepsCard = document.getElementById('steps-card');
  const copyLatexBtn = document.getElementById('btn-copy-latex');
  const copyMdBtn = document.getElementById('btn-copy-md');
  const printPdfBtn = document.getElementById('btn-print-pdf');
  const calcContainer = document.getElementById('calculator-wrapper');
  const exportCsvBtn = document.getElementById('btn-export-csv');

  const triSideA = document.getElementById('tri-side-a');
  const triSideB = document.getElementById('tri-side-b');
  const triSideC = document.getElementById('tri-side-c');
  const triAngleA = document.getElementById('tri-angle-a');
  const triAngleB = document.getElementById('tri-angle-b');
  const triAngleC = document.getElementById('tri-angle-c');
  const btnTriSolve = document.getElementById('btn-tri-solve');
  const btnTriClear = document.getElementById('btn-tri-clear');

  // SPECIAL ANGLE EXACT VALUES

  const specialAngles = {
    '0': { sin: '0', cos: '1', tan: '0', csc: 'undefined', sec: '1', cot: 'undefined' },
    '30': { sin: '1/2', cos: '√3/2', tan: '√3/3', csc: '2', sec: '2√3/3', cot: '√3' },
    '45': { sin: '√2/2', cos: '√2/2', tan: '1', csc: '√2', sec: '√2', cot: '1' },
    '60': { sin: '√3/2', cos: '1/2', tan: '√3', csc: '2√3/3', sec: '2', cot: '√3/3' },
    '90': { sin: '1', cos: '0', tan: 'undefined', csc: '1', sec: 'undefined', cot: '0' },
    '120': { sin: '√3/2', cos: '-1/2', tan: '-√3', csc: '2√3/3', sec: '-2', cot: '-√3/3' },
    '135': { sin: '√2/2', cos: '-√2/2', tan: '-1', csc: '√2', sec: '-√2', cot: '-1' },
    '150': { sin: '1/2', cos: '-√3/2', tan: '-√3/3', csc: '2', sec: '-2√3/3', cot: '-√3' },
    '180': { sin: '0', cos: '-1', tan: '0', csc: 'undefined', sec: '-1', cot: 'undefined' },
    '210': { sin: '-1/2', cos: '-√3/2', tan: '√3/3', csc: '-2', sec: '-2√3/3', cot: '√3' },
    '225': { sin: '-√2/2', cos: '-√2/2', tan: '1', csc: '-√2', sec: '-√2', cot: '1' },
    '240': { sin: '-√3/2', cos: '-1/2', tan: '√3', csc: '-2√3/3', sec: '-2', cot: '√3/3' },
    '270': { sin: '-1', cos: '0', tan: 'undefined', csc: '-1', sec: 'undefined', cot: '0' },
    '300': { sin: '-√3/2', cos: '1/2', tan: '-√3', csc: '-2√3/3', sec: '2', cot: '-√3/3' },
    '315': { sin: '-√2/2', cos: '√2/2', tan: '-1', csc: '-√2', sec: '√2', cot: '-1' },
    '330': { sin: '-1/2', cos: '√3/2', tan: '-√3/3', csc: '-2', sec: '2√3/3', cot: '-√3' },
    '360': { sin: '0', cos: '1', tan: '0', csc: 'undefined', sec: '1', cot: 'undefined' },
    'π/6': { sin: '1/2', cos: '√3/2', tan: '√3/3', csc: '2', sec: '2√3/3', cot: '√3' },
    'π/4': { sin: '√2/2', cos: '√2/2', tan: '1', csc: '√2', sec: '√2', cot: '1' },
    'π/3': { sin: '√3/2', cos: '1/2', tan: '√3', csc: '2√3/3', sec: '2', cot: '√3/3' },
    'π/2': { sin: '1', cos: '0', tan: 'undefined', csc: '1', sec: 'undefined', cot: '0' },
    '2π/3': { sin: '√3/2', cos: '-1/2', tan: '-√3', csc: '2√3/3', sec: '-2', cot: '-√3/3' },
    '3π/4': { sin: '√2/2', cos: '-√2/2', tan: '-1', csc: '√2', sec: '-√2', cot: '-1' },
    '5π/6': { sin: '1/2', cos: '-√3/2', tan: '-√3/3', csc: '2', sec: '-2√3/3', cot: '-√3' },
    'π': { sin: '0', cos: '-1', tan: '0', csc: 'undefined', sec: '-1', cot: 'undefined' },
    '7π/6': { sin: '-1/2', cos: '-√3/2', tan: '√3/3', csc: '-2', sec: '-2√3/3', cot: '√3' },
    '5π/4': { sin: '-√2/2', cos: '-√2/2', tan: '1', csc: '-√2', sec: '-√2', cot: '1' },
    '4π/3': { sin: '-√3/2', cos: '-1/2', tan: '√3', csc: '-2√3/3', sec: '-2', cot: '√3/3' },
    '3π/2': { sin: '-1', cos: '0', tan: 'undefined', csc: '-1', sec: 'undefined', cot: '0' },
    '5π/3': { sin: '-√3/2', cos: '1/2', tan: '-√3', csc: '-2√3/3', sec: '2', cot: '-√3/3' },
    '7π/4': { sin: '-√2/2', cos: '√2/2', tan: '-1', csc: '-√2', sec: '√2', cot: '-1' },
    '11π/6': { sin: '-1/2', cos: '√3/2', tan: '-√3/3', csc: '-2', sec: '2√3/3', cot: '-√3' },
    '2π': { sin: '0', cos: '1', tan: '0', csc: 'undefined', sec: '1', cot: 'undefined' }
  };

  // EXACT SYMBOLIC DETECTION

  function getExactTrigValue(fn, angleDeg, angleRad) {
    let key = null;
    if (engine.getAngleMode() === 'DEG') {
      const normalized = ((angleDeg % 360) + 360) % 360;
      if (Number.isInteger(normalized) && specialAngles[normalized.toString()]) key = normalized.toString();
    } else {
      const pi = Math.PI;
      const normalized = ((angleRad % (2 * pi)) + (2 * pi)) % (2 * pi);
      const fraction = normalized / pi;
      const fractions = {
        '0': 0, '1/6': 1/6, '1/4': 1/4, '1/3': 1/3, '1/2': 1/2,
        '2/3': 2/3, '3/4': 3/4, '5/6': 5/6, '1': 1,
        '7/6': 7/6, '5/4': 5/4, '4/3': 4/3, '3/2': 3/2,
        '5/3': 5/3, '7/4': 7/4, '11/6': 11/6, '2': 2
      };
      for (const [frac, val] of Object.entries(fractions)) {
        if (Math.abs(fraction - val) < 1e-10) { key = (frac === '1' ? '' : frac) + 'π'; break; }
      }
    }
    if (key && specialAngles[key] && specialAngles[key][fn] !== undefined) return specialAngles[key][fn];
    return null;
  }

  function formatExactResult(fn, angleDeg, angleRad, numericResult) {
    const exact = getExactTrigValue(fn, angleDeg, angleRad);
    if (exact !== null) return { exact: true, value: exact, latex: exactToLatex(exact) };
    return { exact: false, value: engine.formatDisplay(numericResult), latex: engine.formatDisplay(numericResult) };
  }

  function exactToLatex(exact) {
    if (exact === 'undefined') return '\\text{undefined}';
    if (exact === '0') return '0';
    if (exact === '1') return '1';
    if (exact === '-1') return '-1';
    return exact.replace(/√(\d+)\/(\d+)/g, '\\frac{\\sqrt{$1}}{$2}').replace(/(\d+)√(\d+)\/(\d+)/g, '\\frac{$1\\sqrt{$2}}{$3}').replace(/\//g, '\\over').replace(/√2/g, '\\sqrt{2}').replace(/√3/g, '\\sqrt{3}').replace(/√/g, '\\sqrt{');
  }

  // AUDIO FEEDBACK

  let audioCtx = null;
  function playClickSound(freq = 700, duration = 0.015) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  // DISPLAY UPDATE

  function updateDisplay() {
    displayExpr.textContent = expression || '0';
    if (lastResult !== null) displayResult.textContent = engine.formatDisplay(lastResult); else displayResult.textContent = '';
    if (displayModeBadge) displayModeBadge.textContent = engine.getAngleMode();
    if (displayShiftBadge) displayShiftBadge.style.opacity = isShiftActive ? '1' : '0';
    if (displayAlphaBadge) displayAlphaBadge.style.opacity = isAlphaActive ? '1' : '0';
  }

  // EXPRESSION HANDLING

  function appendToken(val) {
    playClickSound(650);
    if (lastResult !== null && ['+', '-', '×', '÷', '*', '/', '^', '%'].includes(val)) { expression = 'Ans' + val; lastResult = null; }
    else if (lastResult !== null && !['+', '-', '×', '÷', '*', '/', '^', '%'].includes(val)) { expression = ''; lastResult = null; }
    expression += val; updateDisplay();
  }

  function clearAll() { playClickSound(500, 0.025); expression = ''; lastResult = null; isShiftActive = false; isAlphaActive = false; updateDisplay(); if (stepsCard) stepsCard.classList.add('hidden'); }

  function deleteChar() {
    playClickSound(550, 0.015);
    if (lastResult !== null) { clearAll(); return; }
    const funcs = ['sin(', 'cos(', 'tan(', 'csc(', 'sec(', 'cot(', 'asin(', 'acos(', 'atan(', 'acsc(', 'asec(', 'acot(', 'sinh(', 'cosh(', 'tanh(', 'asinh(', 'acosh(', 'atanh(', 'sqrt(', 'cbrt(', 'ln(', 'log(', 'Ans'];
    let removed = false;
    for (let fn of funcs) { if (expression.endsWith(fn)) { expression = expression.slice(0, -fn.length); removed = true; break; } }
    if (!removed) expression = expression.slice(0, -1);
    updateDisplay();
  }

  // CALCULATION EXECUTION

  function calculate() {
    if (!expression || expression.trim() === '') return;
    playClickSound(800, 0.02);
    try {
      const res = engine.evaluate(expression); lastResult = res; updateDisplay();
      const histItem = { expr: expression, result: res.toString(), timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), mode: engine.getAngleMode() };
      history.unshift(histItem); if (history.length > 50) history.pop(); localStorage.setItem('calcbucket_trig_history', JSON.stringify(history)); renderHistory();
      renderSteps(expression, res);
      const newUrl = new URL(window.location); newUrl.searchParams.set('calc', expression); newUrl.searchParams.set('mode', engine.getAngleMode()); window.history.replaceState({}, '', newUrl);
    } catch (err) { displayResult.textContent = err.message || 'Math Error'; playClickSound(300, 0.05); }
    finally { isShiftActive = false; isAlphaActive = false; updateDisplay(); }
  }

  // ENHANCED STEP-BY-STEP RENDERING WITH EXACT VALUES

  function renderSteps(expr, res) {
    if (!stepsContainer || !stepsCard) return;
    try {
      const baseSteps = stepSolver.generateSteps(expr, res); const enhancedSteps = enhanceTrigSteps(baseSteps, expr, res);
      stepsContainer.innerHTML = '';
      enhancedSteps.forEach((step) => {
        const stepEl = document.createElement('div'); stepEl.className = 'step-item p-3 mb-2 rounded bg-opacity-10 border border-slate-700/50';
        const title = document.createElement('div'); title.className = 'font-semibold text-xs text-sky-400 mb-1'; title.textContent = step.title;
        const explanation = document.createElement('div'); explanation.className = 'text-xs text-slate-300 mb-2'; explanation.textContent = step.explanation;
        const mathEl = document.createElement('div'); mathEl.className = 'katex-formula text-sm overflow-x-auto py-1 text-emerald-300';
        if (window.katex) { window.katex.render(step.latex, mathEl, { throwOnError: false, displayMode: true }); } else { mathEl.textContent = step.latex; }
        stepEl.appendChild(title); stepEl.appendChild(explanation); stepEl.appendChild(mathEl); stepsContainer.appendChild(stepEl);
      });
      stepsCard.classList.remove('hidden');
    } catch (e) { console.error('Step rendering error:', e); }
  }

  function enhanceTrigSteps(baseSteps, expr, res) {
    const enhanced = []; const angleMode = engine.getAngleMode();
    for (const step of baseSteps) {
      if (step.title.startsWith('Evaluate Function:')) {

  // RIGHT TRIANGLE SOLVER

  function solveTriangle() {
    playClickSound(700); triangleSolveSteps = [];
    const inputs = { a: triSideA.value ? parseFloat(triSideA.value) : null, b: triSideB.value ? parseFloat(triSideB.value) : null, c: triSideC.value ? parseFloat(triSideC.value) : null, A: triAngleA.value ? parseFloat(triAngleA.value) : null, B: triAngleB.value ? parseFloat(triAngleB.value) : null };
    const knownCount = Object.values(inputs).filter(v => v !== null && !isNaN(v)).length;
    if (knownCount < 2) { triangleResults.innerHTML = '<p style="color: #f87171; text-align: center;">Enter at least 2 known values.</p>'; return; }
    const isDeg = engine.getAngleMode() === 'DEG'; const toRad = isDeg ? Math.PI / 180 : 1; const toDeg = isDeg ? 180 / Math.PI : 1;
    try {
      triangleSolveSteps.push({ title: 'Given', explanation: 'Known values for right triangle (C = 90°):', latex: formatTriangleGiven(inputs, isDeg) });
      let solved = solveRightTriangle(inputs, isDeg);
      if (!solved) { triangleResults.innerHTML = '<p style="color: #f87171; text-align: center;">Unable to solve with given values.</p>'; return; }
      renderTriangleResults(solved, isDeg);
    } catch (e) { triangleResults.innerHTML = '<p style="color: #f87171; text-align: center;">Error: ' + e.message + '</p>'; }
  }

  function solveRightTriangle(inputs, isDeg) {
    const toRad = isDeg ? Math.PI / 180 : 1; const toDeg = isDeg ? 180 / Math.PI : 1;
    let A = inputs.A ? inputs.A * toRad : null; let B = inputs.B ? inputs.B * toRad : null; let a = inputs.a || null; let b = inputs.b || null; let c = inputs.c || null; const C = Math.PI / 2;
    for (let iter = 0; iter < 10; iter++) {
      let progress = false;
      if (A !== null && B === null) { B = Math.PI / 2 - A; progress = true; } else if (B !== null && A === null) { A = Math.PI / 2 - B; progress = true; }
      if (a !== null && A !== null && c === null) { const sinA = Math.sin(A); if (sinA > 1e-15) { c = a / sinA; progress = true; } }
      if (b !== null && B !== null && c === null) { const sinB = Math.sin(B); if (sinB > 1e-15) { c = b / sinB; progress = true; } }
      if (c !== null && A !== null && a === null) { a = c * Math.sin(A); progress = true; }
      if (c !== null && B !== null && b === null) { b = c * Math.sin(B); progress = true; }
      if (a !== null && c !== null && A === null && a <= c) { A = Math.asin(a / c); progress = true; }
      if (b !== null && c !== null && B !== null && b <= c) { B = Math.asin(b / c); progress = true; }
      if (a !== null && b !== null && c === null) { c = Math.sqrt(a*a + b*b); progress = true; }
      if (a !== null && c !== null && b === null && a <= c) { b = Math.sqrt(c*c - a*a); progress = true; }
      if (b !== null && c !== null && a === null && b <= c) { a = Math.sqrt(c*c - b*b); progress = true; }
      if (!progress) break;
    }
    if (a !== null && (a <= 0 || !isFinite(a))) return null; if (b !== null && (b <= 0 || !isFinite(b))) return null; if (c !== null && (c <= 0 || !isFinite(c))) return null;
    if (A !== null && (A <= 0 || A >= Math.PI/2)) return null; if (B !== null && (B <= 0 || B >= Math.PI/2)) return null;
    if (A !== null && B !== null && Math.abs((A + B) - Math.PI/2) > 1e-10) return null;
    return { a, b, c, A, B, C: Math.PI/2 };
  }

  function formatTriangleGiven(inputs, isDeg) { const parts = []; if (inputs.a !== null) parts.push('a = ' + inputs.a); if (inputs.b !== null) parts.push('b = ' + inputs.b); if (inputs.c !== null) parts.push('c = ' + inputs.c); if (inputs.A !== null) parts.push('A = ' + inputs.A + (isDeg ? '^\\circ' : '')); if (inputs.B !== null) parts.push('B = ' + inputs.B + (isDeg ? '^\\circ' : '')); return 'C = 90^\\circ, \quad ' + parts.join(', '); }
        const match = step.title.match(/Evaluate Function: (\w+)\(([^)]+)\)/);
        if (match) { const fn = match[1]; const arg = match[2]; try { const evaluatedArg = engine.evaluate(arg).toNumber(); let angleDeg, angleRad; if (angleMode === 'DEG') { angleDeg = evaluatedArg; angleRad = evaluatedArg * Math.PI / 180; } else { angleRad = evaluatedArg; angleDeg = evaluatedArg * 180 / Math.PI; } const exactResult = formatExactResult(fn, angleDeg, angleRad, stepSolver.engine.evalFunction(fn, new Decimal(evaluatedArg))); if (exactResult.exact) { enhanced.push({ title: step.title, explanation: step.explanation + ' (Exact value recognized)', latex: '\\' + fn + '(' + stepSolver.toLatex(arg) + ') = ' + exactResult.latex }); continue; } } catch (e) {} }

  function renderTriangleResults(solved, isDeg) { const toDeg = isDeg ? 180 / Math.PI : 1; const degSym = isDeg ? '^\\circ' : ''; let html = '<div style="font-family: var(--font-mono); font-size: 0.85rem; line-height: 2;">'; if (solved.a !== null) html += '<div>a = ' + solved.a.toFixed(6) + '</div>'; if (solved.b !== null) html += '<div>b = ' + solved.b.toFixed(6) + '</div>'; if (solved.c !== null) html += '<div>c (hyp) = ' + solved.c.toFixed(6) + '</div>'; if (solved.A !== null) html += '<div>A = ' + (solved.A * toDeg).toFixed(6) + degSym + '</div>'; if (solved.B !== null) html += '<div>B = ' + (solved.B * toDeg).toFixed(6) + degSym + '</div>'; html += '<div>C = 90' + degSym + '</div>'; if (solved.a !== null && solved.b !== null && solved.c !== null) { const area = 0.5 * solved.a * solved.b; const perimeter = solved.a + solved.b + solved.c; html += '<div style="border-top: 1px solid var(--border-color); margin-top: 0.5rem; padding-top: 0.5rem;">Area = ' + area.toFixed(6) + '</div>'; html += '<div>Perimeter = ' + perimeter.toFixed(6) + '</div>'; } html += '</div>'; triangleResults.innerHTML = html; if (stepsCard && !stepsCard.classList.contains('hidden')) addTriangleStepsToPanel(solved, isDeg); }

  function addTriangleStepsToPanel(solved, isDeg) { const toDeg = isDeg ? 180 / Math.PI : 1; const degSym = isDeg ? '^\\circ' : ''; stepsContainer.innerHTML = ''; addStep({ title: 'Right Triangle Solver', explanation: 'Given two known values, solve for all unknowns using Law of Sines and Pythagorean theorem.', latex: triangleSolveSteps[0]?.latex || 'C = 90^\\circ' }); if (solved.A !== null) addStep({ title: 'Angle A', explanation: 'Found using triangle sum or Law of Sines.', latex: 'A = ' + (solved.A * toDeg).toFixed(6) + degSym }); if (solved.B !== null) addStep({ title: 'Angle B', explanation: 'Complementary to A in right triangle: B = 90° - A.', latex: 'B = ' + (solved.B * toDeg).toFixed(6) + degSym }); if (solved.a !== null) addStep({ title: 'Side a', explanation: 'Computed via a = c·sin(A) or Pythagorean theorem.', latex: 'a = ' + solved.a.toFixed(6) }); if (solved.b !== null) addStep({ title: 'Side b', explanation: 'Computed via b = c·sin(B) or Pythagorean theorem.', latex: 'b = ' + solved.b.toFixed(6) }); if (solved.c !== null) addStep({ title: 'Hypotenuse c', explanation: 'Computed via c = a/sin(A) or Pythagorean theorem.', latex: 'c = ' + solved.c.toFixed(6) }); if (solved.a !== null && solved.b !== null && solved.c !== null) { const area = 0.5 * solved.a * solved.b; const perimeter = solved.a + solved.b + solved.c; addStep({ title: 'Area & Perimeter', explanation: 'Area = ½ab, Perimeter = a + b + c', latex: '\\text{Area} = ' + area.toFixed(6) + ', \quad P = ' + perimeter.toFixed(6) }); } }

  function addStep(step) { const stepEl = document.createElement('div'); stepEl.className = 'step-item p-3 mb-2 rounded bg-opacity-10 border border-slate-700/50'; const title = document.createElement('div'); title.className = 'font-semibold text-xs text-sky-400 mb-1'; title.textContent = step.title; const explanation = document.createElement('div'); explanation.className = 'text-xs text-slate-300 mb-2'; explanation.textContent = step.explanation; const mathEl = document.createElement('div'); mathEl.className = 'katex-formula text-sm overflow-x-auto py-1 text-emerald-300'; if (window.katex) { window.katex.render(step.latex, mathEl, { throwOnError: false, displayMode: true }); } else { mathEl.textContent = step.latex; } stepEl.appendChild(title); stepEl.appendChild(explanation); stepEl.appendChild(mathEl); stepsContainer.appendChild(stepEl); }

  function clearTriangle() { triSideA.value = ''; triSideB.value = ''; triSideC.value = ''; triAngleA.value = ''; triAngleB.value = ''; triangleResults.innerHTML = '<p style="text-align: center; padding: 0.5rem; color: var(--text-muted);">Enter any 2 known values, then press Solve.</p>'; }
      enhanced.push(step);

  // HISTORY RENDERING

  function renderHistory() { if (!historyList) return; historyList.innerHTML = ''; if (history.length === 0) { historyList.innerHTML = '<div class="text-xs text-slate-500 py-3 text-center">No calculations yet</div>'; return; } history.forEach((item) => { const row = document.createElement('div'); row.className = 'history-item flex justify-between items-center p-2 rounded cursor-pointer transition'; row.innerHTML = '<div class="overflow-hidden pr-2"><div class="text-xs text-slate-400 font-mono truncate">' + item.expr + ' (' + item.mode + ')</div><div class="text-sm font-semibold text-emerald-400 font-mono truncate">= ' + item.result + '</div></div><span class="text-[10px] text-slate-500 font-mono shrink-0">' + item.timestamp + '</span>'; row.addEventListener('click', () => { expression = item.expr; lastResult = new Decimal(item.result); engine.setAngleMode(item.mode); angleToggleBtn.textContent = item.mode; updateDisplay(); renderSteps(item.expr, lastResult); }); historyList.appendChild(row); }); }

  // ANGLE MODE TOGGLE

  if (angleToggleBtn) { angleToggleBtn.addEventListener('click', () => { const newMode = engine.getAngleMode() === 'DEG' ? 'RAD' : 'DEG'; engine.setAngleMode(newMode); angleToggleBtn.textContent = newMode; updateDisplay(); if (expression && lastResult !== null) calculate(); }); }

  // THEME / SOUND / SHARE

  if (themeToggleBtn) { themeToggleBtn.addEventListener('click', () => { currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', currentTheme); themeToggleBtn.innerHTML = currentTheme === 'dark' ? '🌙' : '☀️'; }); }
  if (soundToggleBtn) { soundToggleBtn.addEventListener('click', () => { soundEnabled = !soundEnabled; soundToggleBtn.innerHTML = soundEnabled ? '🔊' : '🔇'; }); }
  if (shareBtn) { shareBtn.addEventListener('click', () => { const shareUrl = window.location.origin + window.location.pathname + '?calc=' + encodeURIComponent(expression || '0') + '&mode=' + engine.getAngleMode(); navigator.clipboard.writeText(shareUrl).then(() => { const originalText = shareBtn.innerHTML; shareBtn.innerHTML = '<span class="text-emerald-400">✓ Link Copied!</span>'; setTimeout(() => { shareBtn.innerHTML = originalText; }, 2000); }); }); }

  // COPY / EXPORT / PRINT

  if (copyLatexBtn) { copyLatexBtn.addEventListener('click', () => { if (!expression) return; const latex = stepSolver.toLatex(expression) + (lastResult ? ' = ' + lastResult.toString() : ''); navigator.clipboard.writeText('$' + latex + '$').then(() => { copyLatexBtn.textContent = '✓ Copied LaTeX!'; setTimeout(() => { copyLatexBtn.textContent = 'Copy LaTeX'; }, 1500); }); }); }
  if (copyMdBtn) { copyMdBtn.addEventListener('click', () => { if (!expression) return; const md = '`' + expression + '` = **' + (lastResult ? lastResult.toString() : '') + '**'; navigator.clipboard.writeText(md).then(() => { copyMdBtn.textContent = '✓ Copied Markdown!'; setTimeout(() => { copyMdBtn.textContent = 'Copy Markdown'; }, 1500); }); }); }
  if (exportCsvBtn) { exportCsvBtn.addEventListener('click', () => { if (history.length === 0) return alert('History is empty'); let csv = 'Timestamp,Expression,Angle Mode,Result\n'; history.forEach(h => { csv += '"' + h.timestamp + '","' + h.expr.replace(/"/g, '""') + '","' + h.mode + '","' + h.result + '"\n'; }); const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.setAttribute('href', url); link.setAttribute('download', 'calcbucket_trig_history_' + Date.now() + '.csv'); link.click(); }); }
  if (printPdfBtn) { printPdfBtn.addEventListener('click', () => { window.print(); }); }

  // KEYPAD BUTTON HANDLERS

  document.querySelectorAll('button[data-val]').forEach(btn => { btn.addEventListener('click', () => { const val = btn.getAttribute('data-val'); const shiftVal = btn.getAttribute('data-shift-val'); const alphaVal = btn.getAttribute('data-alpha-val'); if (isShiftActive && shiftVal) { appendToken(shiftVal); isShiftActive = false; } else if (isAlphaActive && alphaVal) { appendToken(alphaVal); isAlphaActive = false; } else { appendToken(val); } updateDisplay(); }); });

  // DEDICATED ACTION BUTTONS

  const btnEquals = document.getElementById('btn-equals'); if (btnEquals) btnEquals.addEventListener('click', calculate);
  const btnAC = document.getElementById('btn-ac'); if (btnAC) btnAC.addEventListener('click', clearAll);
  const btnDEL = document.getElementById('btn-del'); if (btnDEL) btnDEL.addEventListener('click', deleteChar);
  const btnShift = document.getElementById('btn-shift'); if (btnShift) { btnShift.addEventListener('click', () => { isShiftActive = !isShiftActive; isAlphaActive = false; playClickSound(750); updateDisplay(); }); }
  const btnAlpha = document.getElementById('btn-alpha'); if (btnAlpha) { btnAlpha.addEventListener('click', () => { isAlphaActive = !isAlphaActive; isShiftActive = false; playClickSound(750); updateDisplay(); }); }
  if (btnTriSolve) btnTriSolve.addEventListener('click', solveTriangle); if (btnTriClear) btnTriClear.addEventListener('click', clearTriangle);

  // PHYSICAL KEYBOARD SUPPORT

  window.addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (e.key >= '0' && e.key <= '9') { appendToken(e.key); } else if (['+', '-', '*', '/', '(', ')', '^', '%', '.'].includes(e.key)) { appendToken(e.key === '*' ? '×' : (e.key === '/' ? '÷' : e.key)); } else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calculate(); } else if (e.key === 'Backspace') { e.preventDefault(); deleteChar(); } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') { e.preventDefault(); clearAll(); } else if (e.key.toLowerCase() === 's') { appendToken('sin('); } else if (e.key.toLowerCase() === 'c') { appendToken('cos('); } else if (e.key.toLowerCase() === 't') { appendToken('tan('); } else if (e.key.toLowerCase() === 'p') { appendToken('π'); } else if (e.key.toLowerCase() === 'd') { const newMode = engine.getAngleMode() === 'DEG' ? 'RAD' : 'DEG'; engine.setAngleMode(newMode); angleToggleBtn.textContent = newMode; updateDisplay(); } else if (e.key === '°' || (e.shiftKey && e.key === '8')) { appendToken('°'); } });

  // URL STATE RESTORATION

  const params = new URLSearchParams(window.location.search); const initialCalc = params.get('calc') || params.get('expr'); const initialMode = params.get('mode'); if (initialMode && (initialMode === 'DEG' || initialMode === 'RAD')) { engine.setAngleMode(initialMode); angleToggleBtn.textContent = initialMode; } if (initialCalc) { expression = decodeURIComponent(initialCalc); calculate(); } else { updateDisplay(); }

  renderHistory();
});
