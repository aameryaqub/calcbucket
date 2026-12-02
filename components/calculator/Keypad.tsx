'use client';

import React from 'react';
import { Delete } from 'lucide-react';

type KeyVariant = 'number' | 'operator' | 'function' | 'clear' | 'equals';

interface KeypadButtonProps {
  label: string | React.ReactNode;
  value?: string;
  subLabel?: string;
  variant?: KeyVariant;
  onClick: (val: string) => void;
  className?: string;
  ariaLabel?: string;
}

export const KeypadButton: React.FC<KeypadButtonProps> = ({
  label,
  value,
  subLabel,
  variant = 'number',
  onClick,
  className = '',
  ariaLabel,
}) => {
  const getVariantStyles = (): string => {
    switch (variant) {
      case 'clear':
        // Soft-coral destructive isolation as mandated by Design System
        return 'bg-error-container text-on-error-container hover:brightness-95 border-error-container/40 active:translate-y-0.5 font-bold shadow-sm';
      case 'equals':
        // High-emphasis primary action
        return 'bg-secondary text-white hover:bg-primary-container border-secondary active:translate-y-0.5 shadow-md font-bold';
      case 'operator':
        // High-contrast primary operator
        return 'bg-surface-container-high text-secondary hover:bg-surface-container-highest border-outline-variant/40 active:translate-y-0.5 font-bold text-lg';
      case 'function':
        // Secondary STEM functions
        return 'bg-surface-container text-primary hover:bg-surface-container-high border-outline-variant/30 active:translate-y-0.5 font-semibold text-xs sm:text-sm';
      case 'number':
      default:
        // Core numeric pad
        return 'bg-white text-primary hover:bg-surface-container-low border-outline-variant/40 active:translate-y-0.5 font-bold text-base sm:text-lg shadow-tactile';
    }
  };

  const tokenVal = value || (typeof label === 'string' ? label : '');

  return (
    <button
      type="button"
      onClick={() => onClick(tokenVal)}
      aria-label={ariaLabel || (typeof label === 'string' ? label : undefined)}
      className={`relative flex min-h-[44px] sm:min-h-[48px] w-full items-center justify-center rounded-lg border font-mono transition-all duration-75 select-none focus:outline-none focus:ring-2 focus:ring-secondary ${getVariantStyles()} ${className}`}
    >
      <span>{label}</span>
      {subLabel && (
        <span className="absolute top-1 right-1.5 text-[8px] font-sans text-on-surface-variant/70">
          {subLabel}
        </span>
      )}
    </button>
  );
};

export const KeypadGrid: React.FC<{ onKeyPress: (key: string) => void }> = ({ onKeyPress }) => {
  return (
    <div className="grid grid-cols-5 sm:grid-cols-5 gap-1.5 sm:gap-2 w-full select-none" id="scientific-keypad">
      {/* Row 1: Radicals, Trig & Clear */}
      <KeypadButton label="sin" variant="function" onClick={onKeyPress} ariaLabel="sine" />
      <KeypadButton label="cos" variant="function" onClick={onKeyPress} ariaLabel="cosine" />
      <KeypadButton label="tan" variant="function" onClick={onKeyPress} ariaLabel="tangent" />
      <KeypadButton label="AC" variant="clear" onClick={onKeyPress} ariaLabel="All clear" />
      <KeypadButton
        label={<Delete className="w-4 h-4 text-on-error-container" />}
        value="⌫"
        variant="clear"
        onClick={onKeyPress}
        ariaLabel="Backspace delete"
      />

      {/* Row 2: Logs, Constants & Operators */}
      <KeypadButton label="ln" variant="function" onClick={onKeyPress} ariaLabel="natural logarithm" />
      <KeypadButton label="log" variant="function" onClick={onKeyPress} ariaLabel="logarithm base 10" />
      <KeypadButton label="π" variant="function" onClick={onKeyPress} ariaLabel="pi constant" />
      <KeypadButton label="e" variant="function" onClick={onKeyPress} ariaLabel="Euler constant" />
      <KeypadButton label="^" variant="operator" onClick={onKeyPress} ariaLabel="power exponent" />

      {/* Row 3: Square Root, Brackets & Divide */}
      <KeypadButton label="√" value="sqrt(" variant="function" onClick={onKeyPress} ariaLabel="square root" />
      <KeypadButton label="(" variant="function" onClick={onKeyPress} ariaLabel="open parenthesis" />
      <KeypadButton label=")" variant="function" onClick={onKeyPress} ariaLabel="close parenthesis" />
      <KeypadButton label="%" variant="function" onClick={onKeyPress} ariaLabel="percentage" />
      <KeypadButton label="÷" variant="operator" onClick={onKeyPress} ariaLabel="divided by" />

      {/* Row 4: Digits 7, 8, 9 & Multiply */}
      <KeypadButton label="7" variant="number" onClick={onKeyPress} />
      <KeypadButton label="8" variant="number" onClick={onKeyPress} />
      <KeypadButton label="9" variant="number" onClick={onKeyPress} />
      <KeypadButton label="x!" value="!" variant="function" onClick={onKeyPress} ariaLabel="factorial" />
      <KeypadButton label="×" variant="operator" onClick={onKeyPress} ariaLabel="multiplied by" />

      {/* Row 5: Digits 4, 5, 6 & Minus */}
      <KeypadButton label="4" variant="number" onClick={onKeyPress} />
      <KeypadButton label="5" variant="number" onClick={onKeyPress} />
      <KeypadButton label="6" variant="number" onClick={onKeyPress} />
      <KeypadButton label="1/x" value="1/(" variant="function" onClick={onKeyPress} ariaLabel="reciprocal" />
      <KeypadButton label="−" variant="operator" onClick={onKeyPress} ariaLabel="minus" />

      {/* Row 6: Digits 1, 2, 3 & Plus */}
      <KeypadButton label="1" variant="number" onClick={onKeyPress} />
      <KeypadButton label="2" variant="number" onClick={onKeyPress} />
      <KeypadButton label="3" variant="number" onClick={onKeyPress} />
      <KeypadButton label="x²" value="^2" variant="function" onClick={onKeyPress} ariaLabel="squared" />
      <KeypadButton label="+" variant="operator" onClick={onKeyPress} ariaLabel="plus" />

      {/* Row 7: Zero, Decimal, Negate & Equals */}
      <KeypadButton label="0" variant="number" onClick={onKeyPress} />
      <KeypadButton label="." variant="number" onClick={onKeyPress} ariaLabel="decimal point" />
      <KeypadButton label="±" value="-" variant="function" onClick={onKeyPress} ariaLabel="plus minus" />
      <KeypadButton
        label="="
        variant="equals"
        onClick={onKeyPress}
        className="col-span-2 text-xl font-extrabold"
        ariaLabel="Evaluate equals"
      />
    </div>
  );
};
