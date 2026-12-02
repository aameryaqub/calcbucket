'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface KaTeXBlockProps {
  /** LaTeX string to render (also accepted as `math` for legacy compat) */
  latex?: string;
  math?: string;
  /** Display (block) mode */
  displayMode?: boolean;
  block?: boolean;
  className?: string;
  ariaLabel?: string;
}

const KaTeXBlock: React.FC<KaTeXBlockProps> = ({
  latex,
  math,
  displayMode,
  block,
  className = '',
  ariaLabel,
}) => {
  const src = latex ?? math ?? '';
  const isBlock = displayMode ?? block ?? false;

  const html = useMemo(() => {
    try {
      return katex.renderToString(src, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'htmlAndMathml',
      });
    } catch {
      return src;
    }
  }, [src, isBlock]);

  return (
    <span
      className={`katex-render ${className}`}
      aria-label={ariaLabel || src}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export { KaTeXBlock };
export default KaTeXBlock;
