import { useState } from 'react';
import { renderInlineCode } from './InlineText';
import type { AnatomySegment } from '../types/visual_guides';

interface PromptAnatomyPanelProps {
  title: string;
  fileLabel: string;
  segments: AnatomySegment[];
  accent: string;
}

export function PromptAnatomyPanel({
  title,
  fileLabel,
  segments,
  accent,
}: PromptAnatomyPanelProps) {
  const [selectedId, setSelectedId] = useState<string>(segments[0]?.id ?? '');
  const active = segments.find((s) => s.id === selectedId) ?? segments[0];

  if (!active) return null;

  return (
    <div className="space-y-4 border-[1.5px] border-[#14151A] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#DFDCD3] pb-3.5">
        <div>
          <div className="font-mono text-[11px] font-bold" style={{ color: accent }}>
            MỔ XẺ CẤU TRÚC · BẤM TỪNG DÒNG ĐỂ HIỂU VÌ SAO CẦN CÓ NÓ
          </div>
          <h3 className="mt-1 text-lg font-extrabold text-[#14151A] sm:text-xl">{title}</h3>
        </div>
        <span className="border border-[#DFDCD3] bg-[#F3F1EC] px-2.5 py-1 font-mono text-[11px] font-bold text-[#14151A]">
          {fileLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Annotated clickable code/prompt sheet */}
        <div className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-[#14151A] p-4 lg:col-span-7">
          <div className="space-y-2">
            {segments.map((seg, idx) => {
              const isSelected = seg.id === active.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setSelectedId(seg.id)}
                  className="flex w-full items-start gap-3 border px-3 py-2.5 text-left transition-all duration-150"
                  style={{
                    borderTopColor: isSelected ? seg.color : 'rgba(255,255,255,0.1)',
                    borderRightColor: isSelected ? seg.color : 'rgba(255,255,255,0.1)',
                    borderBottomColor: isSelected ? seg.color : 'rgba(255,255,255,0.1)',
                    borderLeftColor: seg.color,
                    borderLeftWidth: '4px',
                    backgroundColor: isSelected ? 'rgba(255,255,255,0.11)' : 'rgba(255,255,255,0.03)',
                  }}
                >
                  <span className="mt-0.5 w-4 shrink-0 font-mono text-[10px] tabular-nums text-[#64748B]">
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-extrabold">
                      <span style={{ color: isSelected ? '#FFFFFF' : '#CBD5E1' }}>
                        {seg.tag}
                      </span>
                      <span className="text-[#94A3B8]">· {seg.techLabel}</span>
                    </div>
                    <div className="font-mono text-xs leading-relaxed text-[#E5E7EB]">
                      {seg.snippet}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[10px] text-[#94A3B8]">
            Mẹo: Bấm lần lượt từ dòng 1 đến {segments.length} để thấy cách mỗi mảnh khóa lỗi riêng biệt.
          </p>
        </div>

        {/* Plain-language anatomy explanation card */}
        <div
          key={active.id}
          className="phase-stage-enter flex flex-col justify-between border-[1.5px] bg-[#FAF9F6] p-4 sm:p-5 lg:col-span-5"
          style={{ borderColor: active.color, boxShadow: `3px 3px 0px ${active.color}` }}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDCD3] pb-2.5">
              <span
                className="px-2 py-0.5 font-mono text-[11px] font-extrabold text-white"
                style={{ backgroundColor: active.color }}
              >
                {active.tag}
              </span>
              <span className="font-mono text-[11px] font-bold text-[#5E626E]">
                {active.techLabel}
              </span>
            </div>

            <div>
              <div className="font-mono text-[10px] font-bold text-[#5E626E]">
                VÍ DỤ ĐỜI THƯỜNG
              </div>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-[#14151A]">
                {renderInlineCode(active.analogy)}
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] font-bold text-[#0D766E]">
                VÌ SAO CẦN DÒNG NÀY
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#3B3E47]">
                {renderInlineCode(active.whyItMatters)}
              </p>
            </div>
          </div>

          <div className="mt-4 border border-[#A91D3A] bg-[#FFF1F3] p-3">
            <div className="font-mono text-[10px] font-extrabold text-[#A91D3A]">
              NẾU XÓA DÒNG NÀY SẼ BỊ GÌ?
            </div>
            <p className="mt-1 text-xs font-medium leading-relaxed text-[#14151A]">
              {renderInlineCode(active.ifMissing)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
