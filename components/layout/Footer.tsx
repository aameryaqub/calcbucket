import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
import { MONETIZATION_CONFIG } from '@/config/monetization';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-outline-variant/40 bg-surface-container-lowest pt-12 pb-16 lg:pb-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Academic Mission Statement */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-container text-white font-mono font-bold text-sm">
                ∑
              </div>
              <span className="text-base font-headline font-bold text-primary">CalcBucket</span>
            </div>
            <p className="text-xs leading-relaxed text-on-surface-variant">
              Free, precision online STEM calculation engine built for university students, educators, and engineers. Zero layout-shift experience, instantaneous step-by-step mathematical proofs, and 100% client-side privacy.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 bg-surface-container-low px-2.5 py-1 text-[11px] font-semibold text-primary">
              <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
              WCAG 2.1 Level AA Compliant
            </div>
          </div>

          {/* Flagship Solvers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-headline">
              Flagship Solvers
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-on-surface-variant">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors">
                  Scientific Calculator
                </Link>
              </li>
              <li>
                <Link href="/quadratic" className="hover:text-secondary transition-colors">
                  Quadratic Formula Analyzer
                </Link>
              </li>
              <li>
                <Link href="/physics/ohms-law" className="hover:text-secondary transition-colors">
                  Ohm&apos;s Law &amp; Circuit Power
                </Link>
              </li>
              <li>
                <Link href="/calculators" className="hover:text-secondary transition-colors">
                  All 40+ Calculators Directory
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-secondary transition-colors">
                  STEM Study Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* STEM Subject Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-headline">
              STEM Disciplines
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-on-surface-variant">
              <li>
                <Link href="/calculus" className="hover:text-secondary transition-colors">
                  Calculus &amp; Analysis
                </Link>
              </li>
              <li>
                <Link href="/linear-algebra" className="hover:text-secondary transition-colors">
                  Linear Algebra &amp; Matrices
                </Link>
              </li>
              <li>
                <Link href="/physics" className="hover:text-secondary transition-colors">
                  Applied Physics &amp; Mechanics
                </Link>
              </li>
              <li>
                <Link href="/computer-systems" className="hover:text-secondary transition-colors">
                  Computer Systems &amp; Bitwise ALU
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Privacy */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-headline">
              Governance &amp; Privacy
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-on-surface-variant">
              <li>
                <Link href="/privacy-policy" className="hover:text-secondary transition-colors">
                  Student Data Privacy (FERPA / COPPA)
                </Link>
              </li>
              <li>
                <Link href="/academic-integrity" className="hover:text-secondary transition-colors">
                  Academic Integrity Policy
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-secondary transition-colors">
                  Accessibility Standards
                </Link>
              </li>
              <li>
                <Link href="/constants" className="hover:text-secondary transition-colors">
                  CODATA 2022 Physical Constants
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors">
                  About CalcBucket
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-secondary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Compliance Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between border-t border-outline-variant/40 pt-4 text-[11px] text-on-surface-variant gap-2">
          <p>© {new Date().getFullYear()} CalcBucket.com. Engineered for higher education. Zero telemetry required.</p>
          <div className="flex items-center gap-3 mt-1 sm:mt-0 font-mono text-[10px]">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              Arbitrary Precision Engine
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-secondary" />
              100% Client-Side Privacy
            </span>
          </div>
        </div>
        <p className="mt-3 text-center sm:text-left text-[10px] text-on-surface-variant/80 leading-relaxed">
          {MONETIZATION_CONFIG.affiliateDisclosure}
        </p>
      </div>
    </footer>
  );
};


export default Footer;
