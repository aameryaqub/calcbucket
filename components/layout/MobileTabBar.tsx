'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calculator, LayoutGrid, Zap, Sparkles, BookOpen } from 'lucide-react';

export const MobileTabBar: React.FC = () => {
  const pathname = usePathname();

  const links = [
    { name: 'Scientific', href: '/', icon: Calculator },
    { name: 'Directory', href: '/calculators', icon: LayoutGrid },
    { name: 'Quadratic', href: '/quadratic', icon: Sparkles },
    { name: "Ohm's Law", href: '/physics/ohms-law', icon: Zap },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md border-t border-outline-variant/40 lg:hidden shadow-[0_-2px_10px_rgba(16,42,67,0.06)]"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="grid grid-cols-4 h-16 max-w-md mx-auto items-center px-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center justify-center min-h-[44px] min-w-[44px] rounded-lg transition-colors py-1 ${
                isActive ? 'text-secondary font-bold' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <span className="text-[10px] mt-1 font-sans">{link.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};


export default MobileTabBar;
