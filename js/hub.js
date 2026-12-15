/**
 * Calcbucket Hub - Main JavaScript Module
 */

(() => {
  'use strict';

  const state = {
    theme: 'dark',
    soundEnabled: true,
    activeFilter: 'all',
    calculators: [
      { id: 'scientific', name: 'Scientific Calculator', icon: '🧮', status: 'live', href: '/scientific', tags: ['trigonometry', 'logarithms', 'combinatorics', 'constants'] },
      { id: 'fraction', name: 'Fraction Calculator', icon: '➗', status: 'coming-soon', href: '/fraction', tags: ['fractions', 'mixed-numbers', 'simplification', 'conversion'] },
      { id: 'quadratic', name: 'Quadratic Formula Solver', icon: '📐', status: 'coming-soon', href: '/quadratic', tags: ['quadratic', 'discriminant', 'complex-roots', 'vertex-form'] },
      { id: 'matrix', name: 'Matrix Calculator', icon: '🔢', status: 'coming-soon', href: '/matrix', tags: ['determinants', 'inverses', 'eigenvalues', 'rref'] },
      { id: 'statistics', name: 'Statistics Calculator', icon: '📊', status: 'coming-soon', href: '/statistics', tags: ['mean', 'sd', 'regression', 'distributions'] },
      { id: 'converter', name: 'Unit Converter', icon: '🔄', status: 'coming-soon', href: '/converter', tags: ['length', 'mass', 'temperature', 'physics-constants'] }
    ]
  };

  const els = {
    themeToggle: null, soundToggle: null, calculatorGrid: null,
    filterButtons: null, searchInput: null, faqItems: null,
    heroCalcPreview: null, shortcutsTable: null
  };

  const audioContext = typeof AudioContext !== 'undefined' ? new AudioContext() : null;
  const clickSoundBuffer = (() => {
    if (!audioContext) return null;
    const sampleRate = audioContext.sampleRate;
    const duration = 0.015;
    const buffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 30) * 0.15;
    }
    return buffer;
  })();

  function playClickSound() {
    if (!state.soundEnabled || !audioContext || !clickSoundBuffer) return;
    try {
      const source = audioContext.createBufferSource();
      source.buffer = clickSoundBuffer;
      const gain = audioContext.createGain();
      gain.gain.value = 0.3;
      source.connect(gain).connect(audioContext.destination);
      source.start();
    } catch (e) {}
  }

  function init() {
    cacheElements();
    restorePreferences();
    bindEvents();
    renderCalculatorGrid();
    initHeroPreview();
    initFAQ();
    initSmoothScroll();
    initShortcutsTable();
    console.log('[Calcbucket Hub] Initialized');
  }

  function cacheElements() {
    els.themeToggle = document.getElementById('btn-theme-toggle');
    els.soundToggle = document.getElementById('btn-sound-toggle');
    els.calculatorGrid = document.getElementById('calculator-grid');
    els.filterButtons = document.querySelectorAll('[data-filter]');
    els.searchInput = document.getElementById('calc-search');
    els.faqItems = document.querySelectorAll('.faq-item');
    els.heroCalcPreview = document.getElementById('hero-calc-preview');
    els.shortcutsTable = document.querySelector('.shortcuts-table');
  }

  function restorePreferences() {
    const savedTheme = localStorage.getItem('calcbucket-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    state.theme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(state.theme);
    const savedSound = localStorage.getItem('calcbucket-sound');
    state.soundEnabled = savedSound !== 'false';
    updateSoundButton();
  }

  function savePreferences() {
    localStorage.setItem('calcbucket-theme', state.theme);
    localStorage.setItem('calcbucket-sound', state.soundEnabled.toString());
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    updateThemeButton();
    savePreferences();
  }

  function toggleTheme() { applyTheme(state.theme === 'dark' ? 'light' : 'dark'); }

  function updateThemeButton() {
    if (!els.themeToggle) return;
    els.themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    els.themeToggle.setAttribute('aria-label', state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    els.themeToggle.title = state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButton();
    savePreferences();
    playClickSound();
  }

  function updateSoundButton() {
    if (!els.soundToggle) return;
    els.soundToggle.textContent = state.soundEnabled ? '🔊' : '🔇';
    els.soundToggle.setAttribute('aria-label', state.soundEnabled ? 'Disable key sounds' : 'Enable key sounds');
    els.soundToggle.title = state.soundEnabled ? 'Disable mechanical key click sound' : 'Enable mechanical key click sound';
  }
  // ============================================================================
  // CALCULATOR GRID RENDERING & FILTERING
  // ============================================================================

  function renderCalculatorGrid(filter = 'all') {
    if (!els.calculatorGrid) return;
    state.activeFilter = filter;

    const filtered = state.calculators.filter(calc => {
      if (filter === 'all') return true;
      if (filter === 'live') return calc.status === 'live';
      if (filter === 'coming-soon') return calc.status === 'coming-soon';
      return calc.tags.includes(filter);
    });

    els.calculatorGrid.innerHTML = filtered.map(calc => `
      <article class="calc-card ${calc.status === 'live' ? 'calc-card-primary' : ''}" data-calc="${calc.id}" data-status="${calc.status}" data-tags="${calc.tags.join(' ')}">
        <div class="calc-icon">${calc.icon}</div>
        <div class="calc-content">
          <h3>${calc.name}</h3>
          <p class="calc-desc">${getCalculatorDescription(calc.id)}</p>
          <ul class="calc-features">
            ${getCalculatorFeatures(calc.id).map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <a href="${calc.href}" class="calc-link" aria-label="Open ${calc.name}">
          <span>${calc.status === 'live' ? 'Launch' : 'Notify Me'}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
        ${calc.status !== 'live' ? '<span class="calc-badge coming-soon">Coming Soon</span>' : ''}
      </article>
    `).join('');

    els.calculatorGrid.querySelectorAll('.calc-link').forEach(link => {
      link.addEventListener('click', playClickSound);
      link.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') playClickSound(); });
    });

    updateFilterButtons();
  }

  function getCalculatorDescription(id) {
    const descriptions = {
      scientific: 'Full Casio fx-991ES PLUS emulation with trigonometry, logarithms, powers, roots, combinatorics, constants (π, e), and natural textbook display.',
      fraction: 'Add, subtract, multiply, and divide fractions and mixed numbers. Automatic simplification to lowest terms with step-by-step reduction.',
      quadratic: 'Solve ax² + bx + c = 0 with discriminant analysis (Δ = b² - 4ac). Returns real roots, complex roots, vertex form, and axis of symmetry.',
      matrix: 'Matrix operations up to 6×6: determinants, inverses, rank, eigenvalues, RREF, multiplication, addition, and Gaussian elimination steps.',
      statistics: 'Descriptive stats (mean, median, mode, SD, variance), linear regression, probability distributions (normal, binomial, Poisson), and confidence intervals.',
      converter: 'Length, mass, volume, temperature, area, speed, pressure, energy, power, time, digital storage, and angle conversions with exact formulas.'
    };
    return descriptions[id] || '';
  }

  function getCalculatorFeatures(id) {
    const features = {
      scientific: ['DEG/RAD/GRAD modes', 'sin, cos, tan, sinh, cosh, tanh', 'log, ln, 10ˣ, eˣ, xʸ, √, ∛', 'nPr, nCr, x!, %, mod', 'Ans memory & history'],
      fraction: ['Proper & improper fractions', 'Mixed number support (3 1/2)', 'Auto-simplify (GCD reduction)', 'Decimal ↔ Fraction conversion', 'Step-by-step work shown'],
      quadratic: ['Real & complex root handling', 'Discriminant step-by-step', 'Vertex form (h, k) output', 'Factored form when rational', 'Graph-ready coordinates'],
      matrix: ['Determinant & inverse', 'RREF with row operation steps', 'Eigenvalues & eigenvectors', 'Matrix arithmetic (A±B, A×B)', 'LU / QR decomposition'],
      statistics: ['Sample & population SD', 'Five-number summary & IQR', 'Linear regression (y = mx + b)', 'Normal, binomial, Poisson CDF/PDF', 'Z/t-score & confidence intervals'],
      converter: ['20+ categories, 200+ units', 'Exact conversion formulas shown', 'Scientific notation support', 'Common physics constants', 'Copy result with units']
    };
    return features[id] || [];
  }

  function updateFilterButtons() {
    els.filterButtons.forEach(btn => {
      const isActive = btn.dataset.filter === state.activeFilter;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  function handleFilterClick(e) {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    playClickSound();
    renderCalculatorGrid(btn.dataset.filter);
  }

  function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const cards = els.calculatorGrid.querySelectorAll('.calc-card');
    cards.forEach(card => {
      const name = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('.calc-desc').textContent.toLowerCase();
      const tags = card.dataset.tags.toLowerCase();
      const matches = !query || name.includes(query) || desc.includes(query) || tags.includes(query);
      card.style.display = matches ? '' : 'none';
    });
  }
  // ============================================================================
  // HERO MINI CALCULATOR PREVIEW
  // ============================================================================

  function initHeroPreview() {
    if (!els.heroCalcPreview) return;
    els.heroCalcPreview.innerHTML = `
      <div class="preview-display">
        <div class="preview-indicators">
          <span class="badge-mode">DEG</span>
          <span style="margin-left:auto; font-size:0.6rem; color:var(--text-muted);">Calcbucket</span>
        </div>
        <div class="preview-expr">sin(45) + √16</div>
        <div class="preview-result">5.707106781</div>
      </div>
      <div class="preview-keypad">
        <div class="preview-row"><button class="preview-btn" disabled>sin</button><button class="preview-btn" disabled>cos</button><button class="preview-btn" disabled>tan</button><button class="preview-btn" disabled>log</button><button class="preview-btn" disabled>ln</button></div>
        <div class="preview-row"><button class="preview-btn" disabled>x²</button><button class="preview-btn" disabled>xʸ</button><button class="preview-btn" disabled>√</button><button class="preview-btn" disabled>(</button><button class="preview-btn" disabled>)</button></div>
        <div class="preview-row"><button class="preview-btn" disabled>π</button><button class="preview-btn" disabled>e</button><button class="preview-btn" disabled>x!</button><button class="preview-btn" disabled>nPr</button><button class="preview-btn" disabled>mod</button></div>
        <div class="preview-row"><button class="preview-btn num" disabled>7</button><button class="preview-btn num" disabled>8</button><button class="preview-btn num" disabled>9</button><button class="preview-btn op" disabled>÷</button><button class="preview-btn op" disabled>×</button></div>
        <div class="preview-row"><button class="preview-btn num" disabled>4</button><button class="preview-btn num" disabled>5</button><button class="preview-btn num" disabled>6</button><button class="preview-btn op" disabled>−</button><button class="preview-btn op" disabled>+</button></div>
        <div class="preview-row"><button class="preview-btn num" disabled>1</button><button class="preview-btn num" disabled>2</button><button class="preview-btn num" disabled>3</button><button class="preview-btn fn" disabled>Ans</button><button class="preview-btn equals" disabled>=</button></div>
        <div class="preview-row"><button class="preview-btn num" disabled style="grid-column:span 2">0</button><button class="preview-btn num" disabled>.</button><button class="preview-btn fn" disabled>×10ˣ</button></div>
      </div>
    `;
    els.heroCalcPreview.querySelectorAll('.preview-btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.05)'; });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  // ============================================================================
  // FAQ ACCORDION
  // ============================================================================

  function initFAQ() {
    els.faqItems.forEach(item => {
      const summary = item.querySelector('summary');
      if (!summary) return;
      summary.addEventListener('click', () => { setTimeout(() => { playClickSound(); }, 0); });
      summary.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); summary.click(); } });
    });
  }

  // ============================================================================
  // SMOOTH SCROLL & NAVIGATION
  // ============================================================================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) { e.preventDefault(); playClickSound(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); target.focus({ preventScroll: true }); }
      });
    });
  }

  // ============================================================================
  // KEYBOARD SHORTCUTS TABLE
  // ============================================================================

  function initShortcutsTable() {
    if (!els.shortcutsTable) return;
    const rows = els.shortcutsTable.querySelectorAll('tbody tr');
    rows.forEach(row => {
      row.addEventListener('mouseenter', () => { row.style.background = 'var(--bg-tertiary)'; });
      row.addEventListener('mouseleave', () => { row.style.background = ''; });
    });
  }
  // ============================================================================
  // EVENT BINDING
  // ============================================================================

  function bindEvents() {
    if (els.themeToggle) {
      els.themeToggle.addEventListener('click', toggleTheme);
      els.themeToggle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); } });
    }
    if (els.soundToggle) {
      els.soundToggle.addEventListener('click', toggleSound);
      els.soundToggle.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSound(); } });
    }
    document.addEventListener('click', (e) => {
      const filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) handleFilterClick(e);
      if (e.target.closest('.calc-link')) playClickSound();
    });
    if (els.searchInput) {
      els.searchInput.addEventListener('input', handleSearch);
      els.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { els.searchInput.value = ''; handleSearch({ target: els.searchInput }); els.searchInput.blur(); }
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
      if ((e.altKey || e.ctrlKey) && e.key.toLowerCase() === 't') { e.preventDefault(); toggleTheme(); }
      if ((e.altKey || e.ctrlKey) && e.key.toLowerCase() === 'm') { e.preventDefault(); toggleSound(); }
      if (e.key === '/' && els.searchInput && document.activeElement !== els.searchInput) { e.preventDefault(); els.searchInput.focus(); }
      if (e.key === 'Escape' && els.searchInput && document.activeElement === els.searchInput) { els.searchInput.value = ''; handleSearch({ target: els.searchInput }); els.searchInput.blur(); }
    });
  }

  // ============================================================================
  // PUBLIC API
  // ============================================================================

  window.CalcbucketHub = {
    getState: () => ({ ...state }),
    setTheme: applyTheme,
    toggleTheme,
    toggleSound,
    filterCalculators: renderCalculatorGrid,
    playClickSound
  };

  // ============================================================================
  // BOOTSTRAP
  // ============================================================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
