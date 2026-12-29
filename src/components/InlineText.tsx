import type { ReactNode } from 'react';

/**
 * Safely renders inline `code` spans wrapped in single backticks as styled <code> tags
 * without ever injecting raw HTML or leaving literal backticks visible in UI copy.
 */
export function renderInlineCode(text: string): ReactNode[] {
  if (!text.includes('`')) return [text];
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="border border-[#DFDCD3] bg-[#F3F1EC] px-1 py-0.5 font-mono text-[0.88em] font-semibold text-[#14151A]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}
