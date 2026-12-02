# Calcbucket.com — High-Precision Scientific Calculator Portal

> **The Next-Generation Online Scientific Calculator & Step-by-Step Solver.**  
> Built for students, engineers, and researchers with zero ads that shift layout, authentic **Casio fx-991ES PLUS** hardware skin emulation, and 100% free LaTeX math derivations.

---

## 🌟 Key Features

1. **Dual-Mode User Interface:**
   * **Modern Minimalist Skin:** Clean, responsive, glassmorphic layout with OLED Dark Mode (`#0d1117`) and crisp Light Mode.
   * **Casio fx-991ES PLUS Emulator Skin:** Replicates the iconic natural textbook layout, gold `SHIFT` key, purple `ALPHA` key, blue function keys, and orange `AC`/`DEL` keys.
2. **Arbitrary-Precision Arithmetic:**
   * Eliminates the IEEE 754 floating-point trap (`0.1 + 0.2 === 0.30000000000000004`) via `Decimal.js` (32-digit precision).
3. **Transparent Step-by-Step Mathematical Derivations:**
   * Instant pedagogical breakdown formatted in LaTeX via **KaTeX**.
   * One-click **Copy as LaTeX**, **Copy as Markdown**, and **Print / Save as PDF Homework Sheet**.
4. **Desktop Keyboard & Numpad Listener:**
   * Full keyboard navigation: numeric keypad (`0-9`, `+`, `-`, `*`, `/`), `Enter` for `=`, `Backspace` for `DEL`, `Escape` for `AC`.
   * Hotkeys: `s` for $\sin$, `c` for $\cos$, `t` for $\tan$, `l` for $\ln$, `p` for $\pi$, `r` for $\sqrt{}$.
5. **Stateful URL Sharing:**
   * Share any formula or problem instantly: `https://calcbucket.com/?calc=sin(45)+sqrt(16)`
6. **Progressive Web App (PWA):**
   * Works 100% offline in school classrooms, planes, or areas with poor internet connection.
7. **SEO & Core Web Vitals Ready:**
   * Zero layout shift (**CLS = 0.00**).
   * Valid JSON-LD structured data for `SoftwareApplication`, `WebApplication`, and `FAQPage`.

---

## 📁 Project Architecture

```
calcbucket.com/
├── index.html            # Semantic HTML5, Schema Markup & SEO Landing Page
├── manifest.json         # PWA Manifest configuration
├── sw.js                 # Service Worker for 100% offline caching
├── css/
│   ├── main.css          # Responsive Modern & Casio fx-991ES skin styling
│   └── katex.min.css     # Local KaTeX mathematical formula stylesheet
├── js/
│   ├── engine.js         # Core mathematical parser, trig, roots, fractions
│   ├── steps.js          # Step-by-step LaTeX derivation engine
│   ├── ui.js             # Keypad handlers, keyboard listeners, audio clicks
│   └── vendor/
│       ├── decimal.min.js# Arbitrary-precision decimal library
│       └── katex.min.js  # High-speed LaTeX rendering engine
└── assets/               # PWA icons & graphics
```

---

## 🚀 How to Run Locally

Because the project is built using modern web standards without heavy build tools, you can run it immediately:

1. **Direct Browser Open:**  
   Simply double-click `index.html` to open it in Google Chrome, Microsoft Edge, Firefox, or Safari.

2. **Using any local HTTP server:**
   * Python: `python -m http.server 8000`
   * VS Code / Antigravity: Click **"Live Server"** or open with preview.

---

## 🌐 Deploy to Cloudflare Pages / Vercel (100% Free)

* **Cloudflare Pages:** Connect repository, select root directory `/`, and deploy with **Zero Build Command**!
* **Vercel / Netlify:** Drag-and-drop the project folder for instant global edge deployment with 100/100 Google Lighthouse scores.

---
© 2026 Calcbucket.com. All rights reserved.
