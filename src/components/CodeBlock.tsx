import { useMemo, useState, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Download } from 'lucide-react';
import { copyTextToClipboard, downloadTextFile } from '../utils/clipboard';

export interface CodeBlockProps {
  code: string;
  label: string;
  language?: string;
  accent?: string;
  accentEnd?: string;
  variant?: 'default' | 'accent' | 'muted';
  showLineNumbers?: boolean;
  collapsibleAfter?: number;
  maxHeightClass?: string;
  downloadFileName?: string;
  metaText?: string;
  notifyLabel?: string;
  onNotify?: (msg: string) => void;
  className?: string;
}

const TOKEN_PATTERN =
  /(\{\{[^}]+\}\}|\[[A-Z0-9_ /+\-:]{2,32}\]|<\/?[a-zA-Z][a-zA-Z0-9_-]*>|\*\*[^*]+\*\*|`[^`]+`)/g;

function renderHighlightedLine(line: string, lineIdx: number, accentTint: string): ReactNode {
  const trimmed = line.trimStart();

  if (trimmed.startsWith('```')) {
    return <span className="font-semibold text-[#64748B]">{line}</span>;
  }

  if (trimmed.startsWith('#')) {
    return (
      <span className="font-bold" style={{ color: accentTint }}>
        {line}
      </span>
    );
  }

  if (trimmed.startsWith('>') || trimmed.startsWith('//')) {
    return <span className="italic text-[#94A3B8]">{line}</span>;
  }

  const parts = line.split(TOKEN_PATTERN);
  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('{{') && part.endsWith('}}')) {
      return (
        <span
          key={`${lineIdx}-${idx}`}
          className="rounded-[2px] bg-[#F59E0B]/20 px-1 font-semibold text-[#FCD34D]"
        >
          {part}
        </span>
      );
    }

    if (part.startsWith('[') && part.endsWith(']') && part.length >= 4) {
      return (
        <span
          key={`${lineIdx}-${idx}`}
          className="font-bold"
          style={{ color: accentTint }}
        >
          {part}
        </span>
      );
    }

    if (part.startsWith('<') && part.endsWith('>') && part.length >= 3) {
      return (
        <span key={`${lineIdx}-${idx}`} className="font-semibold text-[#6EE7B7]">
          {part}
        </span>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <span key={`${lineIdx}-${idx}`} className="font-bold text-white">
          {part.slice(2, -2)}
        </span>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <span
          key={`${lineIdx}-${idx}`}
          className="rounded-[2px] bg-white/10 px-1 text-[#FDE68A]"
        >
          {part}
        </span>
      );
    }

    return <span key={`${lineIdx}-${idx}`}>{part}</span>;
  });
}

function getHeaderAccentTint(accent: string): string {
  switch (accent.toUpperCase()) {
    case '#1E40AF':
      return '#93C5FD';
    case '#0D766E':
      return '#5EEAD4';
    case '#C8431B':
      return '#FDBA74';
    case '#A91D3A':
      return '#FDA4AF';
    default:
      return '#93C5FD';
  }
}

export function CodeBlock({
  code,
  label,
  language,
  accent = '#1E40AF',
  accentEnd = '#0284C7',
  variant = 'default',
  showLineNumbers = false,
  collapsibleAfter,
  maxHeightClass = '',
  downloadFileName,
  metaText,
  notifyLabel,
  onNotify,
  className = '',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);
  const lineCount = lines.length;
  const isCollapsible = typeof collapsibleAfter === 'number' && lineCount > collapsibleAfter;
  const visibleLines = isCollapsible && !expanded ? lines.slice(0, collapsibleAfter) : lines;
  const accentTint = getHeaderAccentTint(accent);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(code);
    if (ok) {
      setCopied(true);
      onNotify?.(`Đã sao chép ${notifyLabel ?? label}`);
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onNotify?.('Không thể sao chép tự động');
    }
  };

  const handleDownload = () => {
    if (!downloadFileName) return;
    downloadTextFile(downloadFileName, code);
    onNotify?.(`Đã tải ${downloadFileName}`);
  };

  const frameBorderColor =
    copied ? '#0D766E' : variant === 'muted' ? '#334155' : '#14151A';

  return (
    <div
      className={`code-block-shell group relative overflow-hidden border-[1.5px] bg-[#14151A] text-[#E5E7EB] transition-[border-color,box-shadow] duration-200 ${
        variant === 'accent' ? 'shadow-[3px_3px_0px_#14151A]' : ''
      } ${className}`}
      style={{
        borderColor: frameBorderColor,
        boxShadow:
          copied
            ? '3px 3px 0px #0D766E'
            : variant === 'accent'
            ? `3px 3px 0px ${accent}`
            : undefined,
      }}
    >
      {/* Animated cognitive-phase gradient rail */}
      <div
        className="h-[3px] w-full transition-all duration-300"
        style={{
          background:
            variant === 'muted'
              ? 'linear-gradient(90deg, #64748B 0%, #94A3B8 100%)'
              : copied
              ? 'linear-gradient(90deg, #0D766E 0%, #10B981 100%)'
              : `linear-gradient(90deg, ${accent} 0%, ${accentEnd} 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Toolbar header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1B1D24] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Minimal architectural window markers */}
          <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden="true">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: variant === 'muted' ? '#64748B' : accent }}
            />
            <span
              className="h-2 w-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: variant === 'muted' ? '#475569' : accentEnd }}
            />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </span>

          <span
            className="truncate font-mono text-[11px] font-bold tracking-wide"
            style={{ color: variant === 'muted' ? '#CBD5E1' : accentTint }}
          >
            {label}
          </span>

          {language && (
            <span className="hidden border border-white/15 bg-white/5 px-1.5 py-[1px] font-mono text-[10px] font-semibold text-[#94A3B8] sm:inline">
              {language}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 no-print">
          <span className="hidden font-mono text-[10px] tabular-nums text-[#94A3B8] sm:inline">
            {metaText ?? `${lineCount} dòng`}
          </span>

          {downloadFileName && (
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1 border border-white/20 bg-white/5 px-2 py-1 font-mono text-[11px] font-bold text-[#E5E7EB] transition-colors duration-150 hover:border-white hover:bg-white hover:text-[#14151A]"
              aria-label={`Tải ${downloadFileName}`}
            >
              <Download className="h-3 w-3" />
              <span className="hidden sm:inline">Tải</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-bold transition-all duration-200 ${
              copied
                ? 'border-[#10B981] bg-[#0D766E] text-white'
                : 'border-white/25 bg-white/10 text-white hover:border-white hover:bg-white hover:text-[#14151A]'
            }`}
            aria-label={`Sao chép ${label}`}
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
          </button>
        </div>
      </div>

      {/* Code body */}
      <div className={`overflow-auto ${maxHeightClass}`}>
        <pre className="whitespace-pre-wrap break-words p-3.5 font-mono text-xs leading-relaxed text-[#E5E7EB]">
          {showLineNumbers ? (
            <code className="block">
              {visibleLines.map((line, i) => (
                <span key={i} className="flex gap-3">
                  <span
                    className="w-6 shrink-0 select-none text-right tabular-nums text-[#525866]"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    {line.length === 0 ? '\u00A0' : renderHighlightedLine(line, i, accentTint)}
                  </span>
                </span>
              ))}
            </code>
          ) : (
            <code className="block">
              {visibleLines.map((line, i) => (
                <span key={i} className="block">
                  {line.length === 0 ? '\u00A0' : renderHighlightedLine(line, i, accentTint)}
                </span>
              ))}
            </code>
          )}
        </pre>
      </div>

      {/* Optional expand / collapse bar for tall Markdown templates */}
      {isCollapsible && (
        <div className="flex items-center justify-center border-t border-white/10 bg-[#1B1D24] py-1.5 no-print">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#CBD5E1] transition-colors hover:text-white"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                Thu gọn ({lineCount} dòng)
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                Xem thêm {lineCount - (collapsibleAfter ?? 0)} dòng nữa
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
