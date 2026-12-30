import { renderInlineCode } from './InlineText';
import type { StripPanel } from '../types/visual_guides';

function PanelSpotSvg({ icon, color }: { icon: StripPanel['icon']; color: string }) {
  const ink = '#14151A';
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="1" y="1" width="40" height="40" fill="#FFFFFF" stroke={ink} strokeWidth="1.5" />
      {icon === 'chat' && (
        <>
          <rect x="9" y="11" width="24" height="16" fill="#F3F1EC" stroke={ink} strokeWidth="1.5" />
          <path d="M14 27V32L20 27" fill="#F3F1EC" stroke={ink} strokeWidth="1.5" />
          <line x1="14" y1="17" x2="28" y2="17" stroke={color} strokeWidth="2" />
          <line x1="14" y1="22" x2="23" y2="22" stroke="#9CA3AF" strokeWidth="2" />
        </>
      )}
      {icon === 'bomb' && (
        <>
          <circle cx="20" cy="24" r="9" fill={color} stroke={ink} strokeWidth="1.5" />
          <path d="M24 16L29 10" stroke={ink} strokeWidth="2" />
          <path d="M29 10L33 12M29 10L30 6" stroke={color} strokeWidth="2" />
          <text x="17.5" y="28" fontSize="11" fontFamily="JetBrains Mono" fontWeight="800" fill="#FFFFFF">!</text>
        </>
      )}
      {icon === 'broken' && (
        <>
          <rect x="9" y="9" width="24" height="24" fill="#FFF1F3" stroke={color} strokeWidth="1.5" />
          <path d="M14 14L28 28M28 14L14 28" stroke={color} strokeWidth="2.5" />
        </>
      )}
      {icon === 'blueprint' && (
        <>
          <rect x="9" y="9" width="24" height="24" fill="#EEF2FF" stroke={color} strokeWidth="1.5" />
          <line x1="13" y1="15" x2="29" y2="15" stroke={color} strokeWidth="2" />
          <line x1="13" y1="21" x2="25" y2="21" stroke={ink} strokeWidth="1.5" />
          <line x1="13" y1="27" x2="28" y2="27" stroke={ink} strokeWidth="1.5" />
        </>
      )}
      {icon === 'shield' && (
        <>
          <path
            d="M21 7L32 12V22C32 28.5 27 33.5 21 36C15 33.5 10 28.5 10 22V12L21 7Z"
            fill={color}
            stroke={ink}
            strokeWidth="1.5"
          />
          <path d="M16 21L19.5 24.5L26 17.5" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
        </>
      )}
      {icon === 'check' && (
        <>
          <rect x="9" y="9" width="24" height="24" fill="#ECFEFC" stroke={color} strokeWidth="1.5" />
          <path d="M14 21.5L19 26.5L28 16" stroke={color} strokeWidth="2.8" fill="none" />
        </>
      )}
      {icon === 'files' && (
        <>
          <rect x="13" y="9" width="19" height="21" fill="#F3F1EC" stroke={ink} strokeWidth="1.5" />
          <rect x="9" y="13" width="19" height="21" fill="#FFFFFF" stroke={color} strokeWidth="1.5" />
          <line x1="13" y1="19" x2="24" y2="19" stroke={color} strokeWidth="1.8" />
          <line x1="13" y1="24" x2="22" y2="24" stroke="#9CA3AF" strokeWidth="1.8" />
        </>
      )}
      {icon === 'search' && (
        <>
          <circle cx="19" cy="19" r="8" fill="#ECFEFC" stroke={color} strokeWidth="2" />
          <path d="M25 25L32 32" stroke={ink} strokeWidth="2.5" />
        </>
      )}
      {icon === 'route' && (
        <>
          <circle cx="11" cy="21" r="3" fill={ink} />
          <path d="M14 21H21L28 13M21 21L28 29" stroke={color} strokeWidth="2" fill="none" />
          <circle cx="30" cy="12" r="2.5" fill={color} />
          <circle cx="30" cy="30" r="2.5" fill={color} />
        </>
      )}
      {icon === 'clock' && (
        <>
          <circle cx="21" cy="21" r="11" fill="#FFFFFF" stroke={color} strokeWidth="2" />
          <path d="M21 14V21L26 24" stroke={ink} strokeWidth="2" fill="none" />
        </>
      )}
      {icon === 'gauge' && (
        <>
          <path d="M10 27A11 11 0 0 1 32 27" stroke={ink} strokeWidth="2" fill="none" />
          <path d="M21 27L28 17" stroke={color} strokeWidth="2.5" />
          <circle cx="21" cy="27" r="2.5" fill={ink} />
        </>
      )}
    </svg>
  );
}

interface BeforeAfterVisualStripProps {
  beforeStrip: {
    heading: string;
    analogy: string;
    panels: [StripPanel, StripPanel, StripPanel];
  };
  afterStrip: {
    heading: string;
    analogy: string;
    panels: [StripPanel, StripPanel, StripPanel];
  };
  accent: string;
}

export function BeforeAfterVisualStrip({
  beforeStrip,
  afterStrip,
  accent,
}: BeforeAfterVisualStripProps) {
  return (
    <div className="space-y-4">
      {/* Row 1: Before (Failure Comic Strip) */}
      <div className="border-[1.5px] border-[#DFDCD3] bg-[#F3F1EC] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-mono text-xs font-extrabold text-[#A91D3A]">
            {beforeStrip.heading}
          </div>
          <span className="text-xs italic text-[#5E626E]">{beforeStrip.analogy}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {beforeStrip.panels.map((panel, idx) => (
            <div key={panel.stepLabel} className="relative flex items-start gap-3 border border-[#DFDCD3] bg-white p-3.5">
              <PanelSpotSvg icon={panel.icon} color="#A91D3A" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px]">
                  <span className="font-bold text-[#5E626E]">{panel.stepLabel}</span>
                  <span className="bg-[#FFF1F3] px-1.5 py-[1px] font-bold text-[#A91D3A]">
                    {panel.techTag}
                  </span>
                </div>
                <div className="text-sm font-extrabold leading-snug text-[#14151A]">
                  {panel.title}
                </div>
                <p className="text-xs leading-relaxed text-[#5E626E]">
                  {renderInlineCode(panel.caption)}
                </p>
              </div>
              {idx < 2 && (
                <span
                  className="pointer-events-none hidden font-mono text-xs font-bold text-[#A91D3A] md:absolute md:-right-2.5 md:top-1/2 md:z-10 md:flex md:-translate-y-1/2 md:bg-[#F3F1EC] md:px-0.5"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: After (Upgraded Success Comic Strip) */}
      <div
        className="border-[1.5px] bg-white p-4 sm:p-5"
        style={{ borderColor: accent, boxShadow: `4px 4px 0px ${accent}` }}
      >
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-mono text-xs font-extrabold" style={{ color: accent }}>
            {afterStrip.heading}
          </div>
          <span className="text-xs italic text-[#3B3E47]">{afterStrip.analogy}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {afterStrip.panels.map((panel, idx) => (
            <div
              key={panel.stepLabel}
              className="relative flex items-start gap-3 border border-[#14151A] bg-[#FAF9F6] p-3.5"
            >
              <PanelSpotSvg icon={panel.icon} color={idx === 2 ? '#0D766E' : accent} />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px]">
                  <span className="font-bold text-[#5E626E]">{panel.stepLabel}</span>
                  <span
                    className="px-1.5 py-[1px] font-bold text-white"
                    style={{ backgroundColor: idx === 2 ? '#0D766E' : accent }}
                  >
                    {panel.techTag}
                  </span>
                </div>
                <div className="text-sm font-extrabold leading-snug text-[#14151A]">
                  {panel.title}
                </div>
                <p className="text-xs leading-relaxed text-[#3B3E47]">
                  {renderInlineCode(panel.caption)}
                </p>
              </div>
              {idx < 2 && (
                <span
                  className="pointer-events-none hidden font-mono text-xs font-bold md:absolute md:-right-2.5 md:top-1/2 md:z-10 md:flex md:-translate-y-1/2 md:bg-white md:px-0.5"
                  style={{ color: accent }}
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Compact horizontal bridge diagram separating learning sections inside each Lab
 * so students always know why they are moving from theory -> simulation -> action.
 */
export function SectionBridgeMini({
  fromLabel,
  toLabel,
  note,
  accent,
}: {
  fromLabel: string;
  toLabel: string;
  note: string;
  accent: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-y border-dashed border-[#DFDCD3] py-2.5 text-xs no-print">
      <span className="font-mono text-[11px] font-semibold text-[#5E626E]">{fromLabel}</span>
      <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden="true" className="shrink-0">
        <path d="M1 5H24" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" className="animate-dash-flow" />
        <path d="M20 1.5L25 5L20 8.5" stroke={accent} strokeWidth="1.5" fill="none" />
      </svg>
      <span className="font-mono text-[11px] font-extrabold" style={{ color: accent }}>
        {toLabel}
      </span>
      <span className="hidden text-[#9CA3AF] sm:inline" aria-hidden="true">·</span>
      <span className="text-[11px] text-[#5E626E]">{note}</span>
    </div>
  );
}
