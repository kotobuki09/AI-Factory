import type { LabDefinition } from '../types/curriculum';

interface HeroSvgProps {
  variant: LabDefinition['heroSvgVariant'];
  accent: string;
}

/**
 * Custom manga-editorial technical vector visual for each lab Hero banner.
 * Zero external image dependencies, crisp Ink + Accent linework, compositor-only SVG animations.
 */
export function LabHeroVisual({ variant, accent }: HeroSvgProps) {
  const ink = '#111318';
  const muted = '#8A93A6';
  const paper = '#F6F7F9';

  return (
    <div className="relative overflow-hidden border-[1.5px] border-[#1C2029] bg-white p-4 shadow-[4px_4px_0px_#1C2029]">
      <div className="pointer-events-none absolute inset-0 speed-lines opacity-70" aria-hidden="true" />
      <svg
        viewBox="0 0 360 220"
        className="relative z-10 h-auto w-full"
        role="img"
        aria-label={`Sơ đồ mô hình trực quan cho ${variant}`}
      >
        <defs>
          <pattern id={`dot-${variant}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#D6DBE4" />
          </pattern>
        </defs>
        <rect x="6" y="6" width="348" height="208" fill={`url(#dot-${variant})`} stroke="#E2E6EE" strokeWidth="1" />

        {/* Subtle comic corner registration marks */}
        <path d="M12 24V12H24M336 12H348V24M348 196V208H336M24 208H12V196" fill="none" stroke={ink} strokeWidth="1.5" />

        {variant === 'prompt' && (
          <g>
            <g className="animate-gentle-float">
              <rect x="34" y="42" width="106" height="136" fill="white" stroke={ink} strokeWidth="2" />
              <text x="48" y="64" fontSize="10" fontFamily="JetBrains Mono" fill={muted}>ZERO-SHOT</text>
              <line x1="48" y1="86" x2="118" y2="86" stroke="#C4CAD6" strokeWidth="6" />
              <line x1="48" y1="110" x2="100" y2="110" stroke="#DCE0E8" strokeWidth="4" />
              <line x1="48" y1="126" x2="112" y2="126" stroke="#DCE0E8" strokeWidth="4" />
              <line x1="48" y1="142" x2="88" y2="142" stroke="#DCE0E8" strokeWidth="4" />
            </g>
            <path d="M150 110H186" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" className="animate-dash-flow" />
            <polygon points="186,104 198,110 186,116" fill={accent} />
            <g>
              <rect x="206" y="28" width="124" height="164" fill="white" stroke={ink} strokeWidth="2.5" />
              <rect x="206" y="28" width="124" height="24" fill={accent} />
              <text x="220" y="44" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">R-T-C-O</text>
              {['ROLE', 'TASK', 'CONTEXT', 'CONSTRAINT', 'FORMAT'].map((label, idx) => (
                <g key={label} transform={`translate(218, ${64 + idx * 24})`}>
                  <rect width="100" height="17" fill={paper} stroke={ink} strokeWidth="1.2" />
                  <rect width="5" height="17" fill={idx === 3 ? '#B91C1C' : accent} />
                  <text x="12" y="12" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>{label}</text>
                </g>
              ))}
            </g>
          </g>
        )}

        {variant === 'skill' && (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(34, ${42 + i * 50})`}>
                <rect width="78" height="34" fill="white" stroke={ink} strokeWidth="1.5" />
                <text x="10" y="21" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>INPUT 0{i + 1}</text>
                <path d="M80 17H134" stroke={ink} strokeWidth="1.5" strokeDasharray="5 4" className="animate-dash-flow" />
              </g>
            ))}
            <g className="animate-gentle-float">
              <rect x="138" y="46" width="84" height="128" fill={accent} stroke={ink} strokeWidth="2.5" />
              <rect x="148" y="58" width="64" height="58" fill="white" stroke={ink} strokeWidth="1.5" />
              <text x="156" y="84" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>SKILL</text>
              <text x="156" y="100" fontSize="9" fontFamily="JetBrains Mono" fill={accent}>.MD</text>
              <line x1="150" y1="132" x2="210" y2="132" stroke="white" strokeWidth="2" />
              <line x1="150" y1="146" x2="200" y2="146" stroke="white" strokeWidth="2" />
              <line x1="150" y1="160" x2="206" y2="160" stroke="white" strokeWidth="2" />
            </g>
            <path d="M224 110H254" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" className="animate-dash-flow" />
            <rect x="256" y="56" width="76" height="108" fill="white" stroke={ink} strokeWidth="2" />
            <text x="266" y="76" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>SCHEMA</text>
            {[0, 1, 2, 3].map((r) => (
              <rect key={r} x="264" y={88 + r * 17} width="60" height="11" fill={r % 2 === 0 ? paper : '#E9EEF7'} stroke={ink} strokeWidth="1" />
            ))}
          </g>
        )}

        {variant === 'tools' && (
          <g>
            <rect x="30" y="76" width="84" height="68" fill="white" stroke={ink} strokeWidth="2.5" />
            <text x="48" y="106" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>LLM</text>
            <text x="46" y="124" fontSize="9" fontFamily="JetBrains Mono" fill={muted}>CORE</text>
            {[
              { y: 42, label: 'CALC' },
              { y: 95, label: 'SEARCH' },
              { y: 148, label: 'URL' },
            ].map((tool, i) => (
              <g key={tool.label}>
                <path
                  d={`M114 110 C 150 110, 150 ${tool.y + 18}, 190 ${tool.y + 18}`}
                  fill="none"
                  stroke={accent}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className="animate-dash-flow"
                />
                <rect x="192" y={tool.y} width="92" height="36" fill="white" stroke={ink} strokeWidth="2" />
                <rect x="192" y={tool.y} width="8" height="36" fill={accent} />
                <text x="212" y={tool.y + 22} fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>
                  {tool.label}
                </text>
                <circle cx="312" cy={tool.y + 18} r="10" fill={accent} className="animate-pulse-node" style={{ animationDelay: `${i * 0.3}s` }} />
                <text x="308" y={tool.y + 22} fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">✓</text>
              </g>
            ))}
          </g>
        )}

        {variant === 'rag' && (
          <g>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={32 + i * 8}
                y={48 + i * 8}
                width="82"
                height="112"
                fill="white"
                stroke={ink}
                strokeWidth="2"
              />
            ))}
            <text x="60" y="96" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>PDF</text>
            <text x="58" y="112" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>DOCS</text>
            <path d="M134 110H184" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" className="animate-dash-flow" />
            <circle cx="212" cy="110" r="28" fill="white" stroke={ink} strokeWidth="2.5" />
            <circle cx="212" cy="110" r="14" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" className="animate-pulse-node" />
            <text x="197" y="156" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>GROUND</text>
            <path d="M242 94L280 68M242 126L280 152" stroke={ink} strokeWidth="1.5" />
            <rect x="282" y="48" width="52" height="40" fill={accent} stroke={ink} strokeWidth="1.5" />
            <text x="292" y="72" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="white">CITE</text>
            <rect x="282" y="132" width="52" height="40" fill="white" stroke={ink} strokeWidth="1.5" />
            <text x="290" y="156" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>STOP</text>
          </g>
        )}

        {variant === 'context' && (
          <g>
            <rect x="26" y="42" width="114" height="136" fill="#F3F1EC" stroke={ink} strokeWidth="2" strokeDasharray="5 3" />
            <text x="38" y="64" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700" fill="#686E7C">RAW DUMP</text>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1="38"
                y1={82 + i * 14}
                x2={i % 2 === 0 ? 124 : 104}
                y2={82 + i * 14}
                stroke={i === 2 || i === 4 ? '#A91D3A' : '#B9B5AC'}
                strokeWidth="5"
              />
            ))}
            <path d="M144 110H188" stroke={accent} strokeWidth="2.5" strokeDasharray="6 4" className="animate-dash-flow" />
            <polygon points="186,104 198,110 186,116" fill={accent} />
            <g className="animate-gentle-float">
              <rect x="204" y="42" width="130" height="136" fill="white" stroke={ink} strokeWidth="2.5" />
              <rect x="204" y="42" width="130" height="24" fill={accent} />
              <text x="216" y="58" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700" fill="white">CONTEXT CARD</text>
              <rect x="216" y="78" width="106" height="18" fill="#ECFEFC" stroke={accent} strokeWidth="1.2" />
              <text x="223" y="90" fontSize="8.5" fontFamily="JetBrains Mono" fill={accent}>SOURCE · 18/05</text>
              <line x1="216" y1="112" x2="314" y2="112" stroke={ink} strokeWidth="3.5" />
              <line x1="216" y1="128" x2="292" y2="128" stroke="#686E7C" strokeWidth="3" />
              <line x1="216" y1="144" x2="306" y2="144" stroke="#686E7C" strokeWidth="3" />
              <text x="216" y="166" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>-64% NOISE</text>
            </g>
          </g>
        )}

        {variant === 'pipeline' && (
          <g>
            {[
              { x: 24, t: 'EXTRACT', c: '#FFFFFF' },
              { x: 138, t: 'ANALYZE', c: accent },
              { x: 252, t: 'WRITER', c: '#FFFFFF' },
            ].map((node, i) => (
              <g key={node.t}>
                <rect x={node.x} y="66" width="84" height="84" fill={node.c} stroke={ink} strokeWidth="2.5" />
                <text
                  x={node.x + 12}
                  y="102"
                  fontSize="10"
                  fontFamily="JetBrains Mono"
                  fontWeight="700"
                  fill={i === 1 ? 'white' : ink}
                >
                  {node.t}
                </text>
                <text
                  x={node.x + 12}
                  y="122"
                  fontSize="9"
                  fontFamily="JetBrains Mono"
                  fill={i === 1 ? 'rgba(255,255,255,0.85)' : muted}
                >
                  SKILL 0{i + 1}
                </text>
                {i < 2 && (
                  <g>
                    <path d={`M${node.x + 84} 108H${node.x + 114}`} stroke={accent} strokeWidth="2.5" strokeDasharray="5 3" className="animate-dash-flow" />
                    <rect x={node.x + 86} y="158" width="28" height="16" fill="white" stroke={ink} strokeWidth="1" />
                    <text x={node.x + 89} y="169" fontSize="7" fontFamily="JetBrains Mono" fill={ink}>JSON</text>
                  </g>
                )}
              </g>
            ))}
          </g>
        )}

        {variant === 'workspace' && (
          <g className="animate-gentle-float">
            <rect x="46" y="30" width="268" height="160" fill="white" stroke={ink} strokeWidth="2.5" />
            <rect x="46" y="30" width="268" height="26" fill={ink} />
            <text x="60" y="47" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">personal-ai-agent/</text>
            {[
              { y: 78, text: 'AGENT_SPEC.md', color: accent },
              { y: 102, text: 'skills/  (3 files)', color: ink },
              { y: 126, text: 'context/ (read-only)', color: '#0F766E' },
              { y: 150, text: 'outputs/weekly_plan.md', color: accent },
            ].map((row) => (
              <g key={row.text}>
                <line x1="68" y1={row.y - 4} x2="88" y2={row.y - 4} stroke="#94A3B8" strokeWidth="1.5" />
                <rect x="92" y={row.y - 11} width="8" height="12" fill={row.color} />
                <text x="108" y={row.y} fontSize="11" fontFamily="JetBrains Mono" fontWeight="600" fill={ink}>
                  {row.text}
                </text>
              </g>
            ))}
          </g>
        )}

        {variant === 'router' && (
          <g>
            <rect x="26" y="88" width="76" height="44" fill="white" stroke={ink} strokeWidth="2" />
            <text x="40" y="114" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>QUERY</text>
            <polygon points="154,68 196,110 154,152 112,110" fill={accent} stroke={ink} strokeWidth="2.5" />
            <text x="134" y="114" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="white">ROUTER</text>
            <path d="M102 110H112" stroke={ink} strokeWidth="2" />
            {['KB', 'WEB', 'SKILL', 'CLARIFY'].map((r, i) => (
              <g key={r}>
                <path
                  d={`M196 110 C 224 110, 224 ${44 + i * 44}, 256 ${44 + i * 44}`}
                  fill="none"
                  stroke={i === 3 ? '#B91C1C' : accent}
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className="animate-dash-flow"
                />
                <rect x="258" y={28 + i * 44} width="74" height="32" fill="white" stroke={ink} strokeWidth="2" />
                <text x="272" y={48 + i * 44} fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>{r}</text>
              </g>
            ))}
          </g>
        )}

        {variant === 'workflow' && (
          <g>
            {['TRIGGER', 'EXTRACT', 'ANALYZE', 'ACTION'].map((step, i) => (
              <g key={step} transform={`translate(${18 + i * 84}, 76)`}>
                <rect width="68" height="68" fill={i === 3 ? accent : 'white'} stroke={ink} strokeWidth="2" />
                <text
                  x="8"
                  y="32"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono"
                  fontWeight="700"
                  fill={i === 3 ? 'white' : ink}
                >
                  0{i + 1}
                </text>
                <text
                  x="8"
                  y="48"
                  fontSize="9"
                  fontFamily="JetBrains Mono"
                  fontWeight="700"
                  fill={i === 3 ? 'white' : accent}
                >
                  {step}
                </text>
                {i < 3 && (
                  <path d="M68 34H84" stroke={accent} strokeWidth="2.5" strokeDasharray="4 3" className="animate-dash-flow-fast" />
                )}
              </g>
            ))}
            <line x1="28" y1="176" x2="332" y2="176" stroke="#D6DBE4" strokeWidth="6" />
            <line x1="28" y1="176" x2="290" y2="176" stroke={accent} strokeWidth="6" />
          </g>
        )}

        {variant === 'critic' && (
          <g>
            <rect x="34" y="54" width="84" height="84" fill="white" stroke={ink} strokeWidth="2" />
            <text x="50" y="94" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={muted}>DRAFT</text>
            <text x="64" y="112" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>V1</text>
            <path d="M118 96H146" stroke={accent} strokeWidth="2.5" strokeDasharray="5 3" className="animate-dash-flow" />
            <rect x="148" y="42" width="74" height="108" fill="#FEF2F2" stroke={accent} strokeWidth="2.5" />
            <text x="163" y="88" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>CRITIC</text>
            <text x="160" y="106" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>3 FIXES</text>
            <path d="M222 96H250" stroke={accent} strokeWidth="2.5" strokeDasharray="5 3" className="animate-dash-flow" />
            <rect x="252" y="54" width="84" height="84" fill={accent} stroke={ink} strokeWidth="2.5" />
            <text x="269" y="94" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">FINAL</text>
            <text x="282" y="112" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700" fill="white">V2</text>
            <path d="M294 140 Q185 190 76 140" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="144" y="182" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>MAX 1–2 LOOPS</text>
          </g>
        )}

        {variant === 'guardrail' && (
          <g>
            <rect x="28" y="72" width="86" height="76" fill="#FEF2F2" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
            <text x="44" y="106" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>&lt;DATA&gt;</text>
            <text x="44" y="122" fontSize="8" fontFamily="JetBrains Mono" fill={ink}>UNTRUSTED</text>
            <path d="M114 110H150" stroke={ink} strokeWidth="2" />
            <path d="M180 44 L224 62 V116 C224 148 180 174 180 174 C180 174 136 148 136 116 V62 Z" fill={accent} stroke={ink} strokeWidth="2.5" className="animate-pulse-node" />
            <text x="159" y="106" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">HITL</text>
            <text x="161" y="122" fontSize="8.5" fontFamily="JetBrains Mono" fill="white">GATE</text>
            <path d="M224 90H258" stroke="#0F766E" strokeWidth="2" />
            <path d="M224 130H258" stroke={accent} strokeWidth="2" />
            <rect x="260" y="72" width="76" height="32" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2" />
            <text x="272" y="92" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="#0F766E">APPROVE</text>
            <rect x="260" y="114" width="76" height="32" fill="#FEF2F2" stroke={accent} strokeWidth="2" />
            <text x="276" y="134" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>REJECT</text>
          </g>
        )}

        {variant === 'benchmark' && (
          <g>
            <line x1="54" y1="176" x2="318" y2="176" stroke={ink} strokeWidth="2" />
            <line x1="54" y1="36" x2="54" y2="176" stroke={ink} strokeWidth="2" />
            {[
              { x: 78, m: 112, a: 36 },
              { x: 126, m: 96, a: 28 },
              { x: 174, m: 124, a: 42 },
              { x: 222, m: 82, a: 22 },
              { x: 270, m: 108, a: 34 },
            ].map((bar, i) => (
              <g key={i}>
                <rect x={bar.x} y={176 - bar.m} width="15" height={bar.m} fill="#CBD5E1" stroke={ink} strokeWidth="1.2" />
                <rect x={bar.x + 17} y={176 - bar.a} width="15" height={bar.a} fill={accent} stroke={ink} strokeWidth="1.2" />
                <text x={bar.x + 7} y="192" fontSize="9" fontFamily="JetBrains Mono" fill={ink}>C{i + 1}</text>
              </g>
            ))}
            <text x="68" y="48" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>ROI -71% TIME</text>
          </g>
        )}

        {variant === 'packaging' && (
          <g className="animate-gentle-float">
            <rect x="64" y="46" width="232" height="134" fill="white" stroke={ink} strokeWidth="2.5" />
            <rect x="64" y="46" width="232" height="28" fill={accent} />
            <text x="80" y="64" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill="white">PORTFOLIO RELEASE</text>
            <rect x="82" y="88" width="90" height="72" fill={paper} stroke={ink} strokeWidth="1.5" />
            <text x="92" y="112" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={ink}>README.md</text>
            <line x1="92" y1="124" x2="156" y2="124" stroke="#94A3B8" strokeWidth="3" />
            <line x1="92" y1="136" x2="148" y2="136" stroke="#94A3B8" strokeWidth="3" />
            <rect x="188" y="88" width="90" height="32" fill="#FEF2F2" stroke={accent} strokeWidth="1.5" />
            <text x="200" y="108" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill={accent}>3-MIN DEMO</text>
            <rect x="188" y="128" width="90" height="32" fill={ink} />
            <text x="204" y="148" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700" fill="white">65 / 65</text>
          </g>
        )}
      </svg>
    </div>
  );
}

interface CompareFlowProps {
  trackA: [string, string, string];
  trackB: [string, string, string];
  accent: string;
}

/**
 * Animated side-by-side Track A vs Track B flow diagram in Part 01.
 * Uses flexible wrapping HTML boxes with animated inline SVG arrows so Vietnamese labels never clip.
 */
export function TrackComparisonDiagram({ trackA, trackB, accent }: CompareFlowProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Track A */}
      <div className="flex flex-col justify-between border-[1.5px] border-[#D6DBE4] bg-[#F8F9FB] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-[#5C6475]">
          <span className="font-mono whitespace-nowrap">TRACK A · BASELINE</span>
          <span className="text-right">Luồng thủ công / mặc định</span>
        </div>
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          {trackA.map((label, i) => (
            <div key={label} className="contents">
              <div className="flex min-h-[60px] flex-1 items-center justify-center border-[1.5px] border-[#9AA3B5] bg-white px-3 py-2.5 text-center text-xs font-semibold leading-snug text-[#3B4252]">
                {label}
              </div>
              {i < 2 && (
                <svg
                  viewBox="0 0 24 12"
                  className="mx-auto h-3 w-6 shrink-0 rotate-90 sm:rotate-0"
                  aria-hidden="true"
                >
                  <line x1="0" y1="6" x2="18" y2="6" stroke="#9AA3B5" strokeWidth="2" strokeDasharray="4 3" />
                  <polygon points="16,2 23,6 16,10" fill="#9AA3B5" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Track B */}
      <div className="flex flex-col justify-between border-[1.5px] border-[#1C2029] bg-white p-4 shadow-[3px_3px_0px_#1C2029] sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold" style={{ color: accent }}>
          <span className="font-mono whitespace-nowrap">TRACK B · UPGRADED</span>
          <span className="text-right">Luồng hệ thống hóa</span>
        </div>
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          {trackB.map((label, i) => {
            const isLast = i === 2;
            return (
              <div key={label} className="contents">
                <div
                  className="flex min-h-[60px] flex-1 items-center justify-center border-[2px] border-[#1C2029] px-3 py-2.5 text-center text-xs font-bold leading-snug"
                  style={{
                    backgroundColor: isLast ? accent : '#FFFFFF',
                    color: isLast ? '#FFFFFF' : '#111318',
                  }}
                >
                  {label}
                </div>
                {i < 2 && (
                  <svg
                    viewBox="0 0 24 12"
                    className="mx-auto h-3 w-6 shrink-0 rotate-90 sm:rotate-0"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="6"
                      x2="18"
                      y2="6"
                      stroke={accent}
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                      className="animate-dash-flow-fast"
                    />
                    <polygon points="16,2 23,6 16,10" fill={accent} />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Escalation architecture SVG shown on Mission Map hero section.
 */
export function EscalationMapSvg() {
  const nodes = [
    { phase: 'PHASE 01', label: 'Prompt & Skill', sub: 'Lab 01–03', color: '#1D4ED8' },
    { phase: 'PHASE 02', label: 'RAG & Data', sub: 'Lab 04–06', color: '#0F766E' },
    { phase: 'PHASE 03', label: 'Agent System', sub: 'Lab 07–09', color: '#C2410C' },
    { phase: 'PHASE 04', label: 'Audit & Demo', sub: 'Lab 10–13', color: '#B91C1C' },
  ];

  return (
    <div className="panel-frame bg-halftone overflow-hidden p-4 sm:p-5">
      <svg viewBox="0 0 740 162" className="h-auto w-full" role="img" aria-label="Sơ đồ 4 giai đoạn nâng cấp từ Prompting lên Personal AI Agent">
        {nodes.map((node, i) => {
          const x = 10 + i * 186;
          const y = 78 - i * 16;
          return (
            <g key={node.phase}>
              <rect x={x} y={y} width="162" height="74" fill="#FFFFFF" stroke="#1C2029" strokeWidth="2.2" />
              <rect x={x} y={y} width="162" height="7" fill={node.color} />
              <text x={x + 12} y={y + 27} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700" fill={node.color}>
                {node.phase}
              </text>
              <text x={x + 12} y={y + 47} fontSize="15" fontFamily="Be Vietnam Pro" fontWeight="800" fill="#111318">
                {node.label}
              </text>
              <text x={x + 12} y={y + 64} fontSize="11" fontFamily="JetBrains Mono" fill="#5C6475">
                {node.sub}
              </text>
              {i < 3 && (
                <path
                  d={`M${x + 162} ${y + 37} L${x + 186} ${y + 21}`}
                  stroke="#1C2029"
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                  className="animate-dash-flow"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
