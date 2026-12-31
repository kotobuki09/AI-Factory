import { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy, HelpCircle, ShieldAlert, Sparkles } from 'lucide-react';
import { renderInlineCode } from './InlineText';
import { copyTextToClipboard } from '../utils/clipboard';
import type { LabConceptPoster, PosterNodeRole } from '../types/concept_poster';

interface LabCheatSheetPosterProps {
  data: LabConceptPoster;
  accent: string;
  accentGradient: string;
  softBg: string;
  onNotify: (msg: string) => void;
}

const ROLE_STYLES: Record<PosterNodeRole, { label: string; color: string; bg: string; border: string }> = {
  input: { label: 'ĐẦU VÀO', color: '#1E40AF', bg: '#EFF6FF', border: '#1E40AF' },
  process: { label: 'XỬ LÝ', color: '#0D766E', bg: '#ECFEFC', border: '#0D766E' },
  guard: { label: 'CHỐT CHẶN', color: '#A91D3A', bg: '#FFF1F3', border: '#A91D3A' },
  output: { label: 'ĐẦU RA', color: '#115E59', bg: '#F0FDF4', border: '#15803D' },
};

function formatPosterCopyText(data: LabConceptPoster): string {
  const { poster, summary30s } = data;
  const lines = [
    `# ${poster.posterCode}: ${poster.headline}`,
    `Ví dụ đời thường: ${poster.metaphor}`,
    '',
    '## Tóm tắt nhanh 30 giây',
    `- Là gì: ${summary30s.whatIsIt}`,
    `- Không có thì sao: ${summary30s.whyNeedIt}`,
    `- Khác biệt đầu ra: ${summary30s.whatChanges}`,
    '',
    '## 3 khái niệm kỹ thuật cốt lõi',
    ...poster.conceptDeepDive.map(
      (c) => `- ${c.techTerm}: ${c.plainMeaning} | Trước: ${c.contrastBefore} -> Sau: ${c.contrastAfter}`
    ),
    '',
    `## Quy tắc vàng: ${poster.goldenRule}`,
    `## Câu hỏi tự kiểm trên bài của bạn: ${poster.selfCheckQuestion}`,
  ];
  return lines.join('\n');
}

export function LabCheatSheetPoster({
  data,
  accent,
  accentGradient,
  softBg,
  onNotify,
}: LabCheatSheetPosterProps) {
  const [copied, setCopied] = useState(false);
  const { poster } = data;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(formatPosterCopyText(data));
    setCopied(ok);
    onNotify(ok ? `Đã sao chép ${poster.posterCode}` : 'Không thể sao chép tự động');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="sec-poster"
      aria-label={`Poster tóm tắt ${poster.posterCode}`}
      className="scroll-mt-28 relative overflow-hidden border-[2px] border-[#14151A] bg-[#FFFDF9]"
      style={{ boxShadow: `6px 6px 0px ${accent}` }}
    >
      {/* Registration Corner Marks */}
      <span className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-white/60 z-10" aria-hidden="true" />
      <span className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-white/60 z-10" aria-hidden="true" />

      {/* Bold Risograph Poster Header */}
      <div
        className="relative px-5 py-5 text-white sm:px-8 sm:py-6"
        style={{ backgroundImage: accentGradient }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] font-extrabold tracking-widest text-white/90">
              {poster.posterCode} · BẢNG TÓM TẮT 1 TRANG
            </div>
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              {poster.headline}
            </h2>
            <p className="max-w-[68ch] text-sm leading-relaxed text-white/95">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white/80 mr-1.5">
                Hình dung nhanh:
              </span>
              {poster.metaphor}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 border-[1.5px] border-white bg-[#14151A]/90 px-3 py-2 font-mono text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-[#14151A] no-print"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Đã sao chép' : 'Copy thẻ nhớ'}
          </button>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-7">
        {/* 4-Node Visual Mechanism Flow */}
        <div className="space-y-2.5">
          <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5E626E]">
            A · Cơ chế hoạt động qua 4 mắt xích
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-2">
            {poster.diagramNodes.map((node, idx) => {
              const role = ROLE_STYLES[node.role];
              return (
                <div key={node.code} className="relative flex items-stretch gap-2">
                  <div
                    className="flex flex-1 flex-col justify-between border-[1.5px] bg-white p-3.5"
                    style={{
                      borderTopColor: role.border,
                      borderRightColor: role.border,
                      borderBottomColor: role.border,
                      borderLeftColor: role.border,
                      backgroundColor: role.bg,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-extrabold tabular-nums" style={{ color: role.color }}>
                        {node.code}
                      </span>
                      <span className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#5E626E]">
                        {role.label}
                      </span>
                    </div>
                    <div className="mt-2.5 text-sm font-extrabold leading-snug text-[#14151A]">
                      {node.label}
                    </div>
                    <div className="mt-2 font-mono text-[11px] font-bold" style={{ color: role.color }}>
                      {node.techTag}
                    </div>
                  </div>
                  {idx < poster.diagramNodes.length - 1 && (
                    <div className="hidden items-center justify-center md:flex" aria-hidden="true">
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#14151A]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Core Technical Concept Decoders (Directly answers student struggle with RAG/Guardrails/etc.) */}
        <div className="space-y-3 border-t border-dashed border-[#DFDCD3] pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
              B · Giải mã 3 khái niệm kỹ thuật lõi (bằng ngôn ngữ đời thường)
            </div>
            <span className="font-mono text-[10px] font-semibold text-[#5E626E]">
              Trước (cách cũ) → Sau (khi hiểu đúng)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {poster.conceptDeepDive.map((item) => (
              <div
                key={item.techTerm}
                className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-4"
              >
                <div>
                  <div
                    className="inline-block border px-2 py-0.5 font-mono text-[11px] font-extrabold"
                    style={{
                      borderTopColor: accent,
                      borderRightColor: accent,
                      borderBottomColor: accent,
                      borderLeftColor: accent,
                      backgroundColor: softBg,
                      color: accent,
                    }}
                  >
                    {item.techTerm}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#14151A]">
                    {renderInlineCode(item.plainMeaning)}
                  </p>
                </div>

                <div className="mt-3.5 space-y-1.5 border-t border-[#ECE9E1] pt-3 text-xs">
                  <div className="border-l-[3px] border-l-[#A91D3A] bg-[#FFF1F3]/70 px-2.5 py-1.5 text-[#3B3E47]">
                    <span className="font-mono text-[10px] font-bold text-[#A91D3A] mr-1">TRƯỚC:</span>
                    {renderInlineCode(item.contrastBefore)}
                  </div>
                  <div className="border-l-[3px] border-l-[#0D766E] bg-[#ECFEFC]/80 px-2.5 py-1.5 text-[#14151A]">
                    <span className="font-mono text-[10px] font-bold text-[#0D766E] mr-1">SAU:</span>
                    {renderInlineCode(item.contrastAfter)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Use When / Avoid When */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="border-[1.5px] border-[#0D766E] bg-[#ECFEFC] p-4">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-[#0D766E]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Khi nào nên áp dụng?
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#14151A]">
              {poster.useWhen.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0D766E]" />
                  <span>{renderInlineCode(point)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-[1.5px] border-[#A91D3A] bg-[#FFF1F3] p-4">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase text-[#A91D3A]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Lỗi tư duy cần tránh
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#14151A]">
              {poster.avoidWhen.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#A91D3A]" />
                  <span>{renderInlineCode(point)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Golden Rule + Self-Check Question */}
        <div className="grid grid-cols-1 gap-4 border-t-[1.5px] border-[#14151A] pt-4 lg:grid-cols-12">
          <div
            className="flex items-start gap-3 border-[1.5px] border-[#14151A] p-4 lg:col-span-6"
            style={{ backgroundColor: softBg }}
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
            <div>
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
                Quy tắc vàng để nhớ mãi
              </div>
              <p className="mt-1 text-sm font-extrabold leading-relaxed text-[#14151A]">
                {poster.goldenRule}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-[1.5px] border-[#14151A] bg-[#F3F1EC] p-4 lg:col-span-6">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" />
            <div>
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#1E40AF]">
                Tự hỏi trên bài toán riêng của bạn
              </div>
              <p className="mt-1 text-sm font-medium leading-relaxed text-[#14151A]">
                {renderInlineCode(poster.selfCheckQuestion)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
