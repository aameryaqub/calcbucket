/**
 * Calcbucket.com - UI Controller, Hardware Emulation & Interaction Layer
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Instantiate Core Engine & Step Solver
  const engine = new CalcEngine();
  const stepSolver = new StepSolver(engine);

  // State Variables
  let expression = '';
  let lastResult = null;
  let isShiftActive = false;
  let isAlphaActive = false;
  let soundEnabled = true;
  let currentSkin = 'modern'; // 'modern' or 'casio'
  let currentTheme = 'dark';   // 'dark' or 'light'
  let history = JSON.parse(localStorage.getItem('calcbucket_history') || '[]');

  // DOM Elements
  const displayExpr = document.getElementById('display-expr');
  const displayResult = document.getElementById('display-result');
  const displayModeBadge = document.getElementById('display-mode-badge');
  const displayShiftBadge = document.getElementById('display-shift-badge');
  const displayAlphaBadge = document.getElementById('display-alpha-badge');
  const angleToggleBtn = document.getElementById('btn-angle-toggle');
  const skinToggleBtn = document.getElementById('btn-skin-toggle');
  const themeToggleBtn = document.getElementById('btn-theme-toggle');
  const soundToggleBtn = document.getElementById('btn-sound-toggle');
  const shareBtn = document.getElementById('btn-share');
  const historyList = document.getElementById('history-list');
  const clearHistoryBtn = document.getElementById('btn-clear-history');
  const stepsContainer = document.getElementById('steps-content');
  const stepsCard = document.getElementById('steps-card');
  const copyLatexBtn = document.getElementById('btn-copy-latex');
  const copyMdBtn = document.getElementById('btn-copy-md');
  const exportCsvBtn = document.getElementById('btn-export-csv');
  const printPdfBtn = document.getElementById('btn-print-pdf');
  const calcContainer = document.getElementById('calculator-wrapper');

  // Web Audio Context for realistic tactile clicks
  let audioCtx = null;
  function playClickSound(freq = 700, duration = 0.015) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio autoplay may be blocked until user gesture
    }
  }

  // Update LCD / OLED Display
  function updateDisplay() {
    displayExpr.textContent = expression || '0';
    if (lastResult !== null) {
      displayResult.textContent = engine.formatDisplay(lastResult);
    } else {
      displayResult.textContent = '';
    }

    if (displayModeBadge) displayModeBadge.textContent = engine.getAngleMode();
    if (displayShiftBadge) displayShiftBadge.style.opacity = isShiftActive ? '1' : '0';
    if (displayAlphaBadge) displayAlphaBadge.style.opacity = isAlphaActive ? '1' : '0';
  }

  // Append token to expression
  function appendToken(val) {
    playClickSound(650);

    // If result was just calculated and user inputs an operator, continue from Ans
    if (lastResult !== null && ['+', '-', '×', '÷', '*', '/', '^', '%'].includes(val)) {
      expression = 'Ans' + val;
      lastResult = null;
    } else if (lastResult !== null && !['+', '-', '×', '÷', '*', '/', '^', '%'].includes(val)) {
      // New calculation
      expression = '';
      lastResult = null;
    }

    expression += val;
    updateDisplay();
  }

  // Handle All Clear (AC)
  function clearAll() {
    playClickSound(500, 0.025);
    expression = '';
    lastResult = null;
    isShiftActive = false;
    isAlphaActive = false;
    updateDisplay();
    if (stepsCard) stepsCard.classList.add('hidden');
  }

  // Handle Delete (DEL)
  function deleteChar() {
    playClickSound(550, 0.015);
    if (lastResult !== null) {
      clearAll();
      return;
    }
    // Delete functions as whole words if applicable
    const funcs = ['sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'sqrt(', 'cbrt(', 'log(', 'ln(', 'Ans'];
    let removed = false;
    for (let fn of funcs) {
      if (expression.endsWith(fn)) {
        expression = expression.slice(0, -fn.length);
        removed = true;
        break;
      }
    }
    if (!removed) {
      expression = expression.slice(0, -1);
    }
    updateDisplay();
  }

  // Render Step-by-Step with KaTeX
  function renderSteps(expr, res) {
    if (!stepsContainer || !stepsCard) return;
    try {
      const steps = stepSolver.generateSteps(expr, res);
      stepsContainer.innerHTML = '';

      steps.forEach((step, idx) => {
        const stepEl = document.createElement('div');
        stepEl.className = 'step-item p-3 mb-2 rounded bg-opacity-10 border border-slate-700/50';

        const title = document.createElement('div');
        title.className = 'font-semibold text-xs text-sky-400 mb-1';
        title.textContent = step.title;

        const explanation = document.createElement('div');
        explanation.className = 'text-xs text-slate-300 mb-2';
        explanation.textContent = step.explanation;

        const mathEl = document.createElement('div');
        mathEl.className = 'katex-formula text-sm overflow-x-auto py-1 text-emerald-300';

        if (window.katex) {
          window.katex.render(step.latex, mathEl, {
            throwOnError: false,
            displayMode: true
          });
        } else {
          mathEl.textContent = step.latex;
        }

        stepEl.appendChild(title);
        stepEl.appendChild(explanation);
        stepEl.appendChild(mathEl);
        stepsContainer.appendChild(stepEl);
      });

      stepsCard.classList.remove('hidden');
    } catch (e) {
      console.error('Step rendering error:', e);
    }
  }

  // Execute Calculation
  function calculate() {
    if (!expression || expression.trim() === '') return;
    playClickSound(800, 0.02);

    try {
      const res = engine.evaluate(expression);
      lastResult = res;
      updateDisplay();

      // Add to History
      const histItem = {
        expr: expression,
        result: res.toString(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      history.unshift(histItem);
      if (history.length > 50) history.pop();
      localStorage.setItem('calcbucket_history', JSON.stringify(history));
      renderHistory();

      // Render Pedagogical Step-by-Step Breakdown
      renderSteps(expression, res);

      // Auto-update URL query parameter for state persistence
      const newUrl = new URL(window.location);
      newUrl.searchParams.set('calc', expression);
      window.history.replaceState({}, '', newUrl);

    } catch (err) {
      displayResult.textContent = err.message || 'Math Error';
      playClickSound(300, 0.05);
    } finally {
      isShiftActive = false;
      isAlphaActive = false;
      updateDisplay();
    }
  }

  // Render History List
  function renderHistory() {
    if (!historyList) return;
    historyList.innerHTML = '';
    if (history.length === 0) {
      historyList.innerHTML = '<div class="text-xs text-slate-500 py-3 text-center">No calculations yet</div>';
      return;
    }

    history.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'history-item flex justify-between items-center p-2 rounded cursor-pointer transition';
      row.innerHTML = `
        <div class="overflow-hidden pr-2">
          <div class="text-xs text-slate-400 font-mono truncate">${item.expr}</div>
          <div class="text-sm font-semibold text-emerald-400 font-mono truncate">= ${item.result}</div>
        </div>
        <span class="text-[10px] text-slate-500 font-mono shrink-0">${item.timestamp}</span>
      `;
      row.addEventListener('click', () => {
        expression = item.expr;
        lastResult = new Decimal(item.result);
        updateDisplay();
        renderSteps(item.expr, lastResult);
      });
      historyList.appendChild(row);
    });
  }

  // History Clear
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      history = [];
      localStorage.removeItem('calcbucket_history');
      renderHistory();
    });
  }

  // Angle Toggle (DEG / RAD)
  if (angleToggleBtn) {
    angleToggleBtn.addEventListener('click', () => {
      const newMode = engine.getAngleMode() === 'DEG' ? 'RAD' : 'DEG';
      engine.setAngleMode(newMode);
      angleToggleBtn.textContent = newMode;
      updateDisplay();
      if (expression && lastResult !== null) {
        calculate();
      }
    });
  }

  // Skin Switcher (Modern Minimalist vs Casio fx-991ES Emulator)
  if (skinToggleBtn) {
    skinToggleBtn.addEventListener('click', () => {
      currentSkin = currentSkin === 'modern' ? 'casio' : 'modern';
      calcContainer.setAttribute('data-skin', currentSkin);
      skinToggleBtn.innerHTML = currentSkin === 'casio' 
        ? '<span class="text-amber-400 font-semibold">Casio fx-991ES</span>' 
        : '<span>Modern Minimal</span>';
    });
  }

  // Theme Switcher (Dark vs Light)
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
      themeToggleBtn.innerHTML = currentTheme === 'dark' ? '🌙' : '☀️';
    });
  }

  // Sound Toggle
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      soundToggleBtn.innerHTML = soundEnabled ? '🔊' : '🔇';
    });
  }

  // Share URL Generator
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const shareUrl = `${window.location.origin}${window.location.pathname}?calc=${encodeURIComponent(expression || '0')}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        const originalText = shareBtn.innerHTML;
        shareBtn.innerHTML = '<span class="text-emerald-400">✓ Link Copied!</span>';
        setTimeout(() => {
          shareBtn.innerHTML = originalText;
        }, 2000);
      });
    });
  }

  // Copy LaTeX
  if (copyLatexBtn) {
    copyLatexBtn.addEventListener('click', () => {
      if (!expression) return;
      const latex = stepSolver.toLatex(expression) + (lastResult ? ` = ${lastResult.toString()}` : '');
      navigator.clipboard.writeText(`$${latex}$`).then(() => {
        copyLatexBtn.textContent = '✓ Copied LaTeX!';
        setTimeout(() => { copyLatexBtn.textContent = 'Copy LaTeX'; }, 1500);
      });
    });
  }

  // Copy Markdown
  if (copyMdBtn) {
    copyMdBtn.addEventListener('click', () => {
      if (!expression) return;
      const md = `\`${expression}\` = **${lastResult ? lastResult.toString() : ''}**`;
      navigator.clipboard.writeText(md).then(() => {
        copyMdBtn.textContent = '✓ Copied Markdown!';
        setTimeout(() => { copyMdBtn.textContent = 'Copy Markdown'; }, 1500);
      });
    });
  }

  // Export CSV History
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      if (history.length === 0) return alert('History is empty');
      let csv = 'Timestamp,Expression,Result\n';
      history.forEach(h => {
        csv += `"${h.timestamp}","${h.expr.replace(/"/g, '""')}","${h.result}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `calcbucket_history_${Date.now()}.csv`);
      link.click();
    });
  }

  // Print PDF Homework Sheet
  if (printPdfBtn) {
    printPdfBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Keypad Button Click Handlers
  document.querySelectorAll('button[data-val]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val');
      const shiftVal = btn.getAttribute('data-shift-val');
      const alphaVal = btn.getAttribute('data-alpha-val');

      if (isShiftActive && shiftVal) {
        appendToken(shiftVal);
        isShiftActive = false;
      } else if (isAlphaActive && alphaVal) {
        appendToken(alphaVal);
        isAlphaActive = false;
      } else {
        appendToken(val);
      }
      updateDisplay();
    });
  });

  // Dedicated Action Buttons
  const btnEquals = document.getElementById('btn-equals');
  if (btnEquals) btnEquals.addEventListener('click', calculate);

  const btnAC = document.getElementById('btn-ac');
  if (btnAC) btnAC.addEventListener('click', clearAll);

  const btnDEL = document.getElementById('btn-del');
  if (btnDEL) btnDEL.addEventListener('click', deleteChar);

  const btnShift = document.getElementById('btn-shift');
  if (btnShift) {
    btnShift.addEventListener('click', () => {
      isShiftActive = !isShiftActive;
      isAlphaActive = false;
      playClickSound(750);
      updateDisplay();
    });
  }

  const btnAlpha = document.getElementById('btn-alpha');
  if (btnAlpha) {
    btnAlpha.addEventListener('click', () => {
      isAlphaActive = !isAlphaActive;
      isShiftActive = false;
      playClickSound(750);
      updateDisplay();
    });
  }

  // Physical Desktop Keyboard Support
  window.addEventListener('keydown', (e) => {
    // Prevent default scrolling on space or slash
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key >= '0' && e.key <= '9') {
      appendToken(e.key);
    } else if (['+', '-', '*', '/', '(', ')', '^', '%', '.'].includes(e.key)) {
      appendToken(e.key === '*' ? '×' : (e.key === '/' ? '÷' : e.key));
    } else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      calculate();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      deleteChar();
    } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
      e.preventDefault();
      clearAll();
    } else if (e.key.toLowerCase() === 's') {
      appendToken('sin(');
    } else if (e.key.toLowerCase() === 't') {
      appendToken('tan(');
    } else if (e.key.toLowerCase() === 'l') {
      appendToken('ln(');
    } else if (e.key.toLowerCase() === 'p') {
      appendToken('π');
    } else if (e.key.toLowerCase() === 'r') {
      appendToken('sqrt(');
    }
  });

  // Read URL query parameter for state sharing (?calc=...)
  const params = new URLSearchParams(window.location.search);
  const initialCalc = params.get('calc') || params.get('expr');
  if (initialCalc) {
    expression = decodeURIComponent(initialCalc);
    calculate();
  } else {
    updateDisplay();
  }

  renderHistory();
});
