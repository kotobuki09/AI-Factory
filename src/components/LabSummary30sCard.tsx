import { ArrowDownRight, Clock } from 'lucide-react';
import { renderInlineCode } from './InlineText';
import type { LabConceptPoster } from '../types/concept_poster';

interface LabSummary30sCardProps {
  data: LabConceptPoster;
  accent: string;
  accentGradient: string;
  softBg: string;
  onJumpToPoster: () => void;
}

export function LabSummary30sCard({
  data,
  accent,
  accentGradient,
  softBg,
  onJumpToPoster,
}: LabSummary30sCardProps) {
  const { summary30s } = data;

  return (
    <section
      aria-label="Tóm tắt bài học trong 30 giây"
      className="relative overflow-hidden border-[1.5px] border-[#14151A] bg-white shadow-[4px_4px_0px_#14151A]"
    >
      <div
        className="phase-rail-animated h-[4px] w-full"
        style={{ backgroundImage: accentGradient }}
        aria-hidden="true"
      />

      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE9E1] pb-3">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center text-white"
              style={{ backgroundImage: accentGradient }}
            >
              <Clock className="h-3.5 w-3.5" />
            </span>
            <h2 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#14151A]">
              Hiểu nhanh trong 30 giây
            </h2>
          </div>

          <button
            type="button"
            onClick={onJumpToPoster}
            className="inline-flex items-center gap-1 border-[1.5px] px-2.5 py-1 font-mono text-[11px] font-bold transition-colors hover:bg-[#14151A] hover:text-white"
            style={{
              borderColor: accent,
              backgroundColor: softBg,
              color: accent,
            }}
          >
            Xem Poster 1 trang
            <ArrowDownRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-3.5">
            <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: accent }}>
              01 · Nó là gì?
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#14151A]">
              {renderInlineCode(summary30s.whatIsIt)}
            </p>
          </div>

          <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-3.5">
            <div className="font-mono text-[10px] font-extrabold uppercase text-[#A91D3A]">
              02 · Không có thì sao?
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#14151A]">
              {renderInlineCode(summary30s.whyNeedIt)}
            </p>
          </div>

          <div className="border border-[#E5E1D8] bg-[#FAF9F6] p-3.5">
            <div className="font-mono text-[10px] font-extrabold uppercase text-[#0D766E]">
              03 · Khác biệt đầu ra
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#14151A]">
              {renderInlineCode(summary30s.whatChanges)}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-[#DFDCD3] pt-3">
          <span className="font-mono text-[10px] font-bold uppercase text-[#5E626E]">
            3 khái niệm lõi:
          </span>
          {summary30s.coreTechTerms.map((term) => (
            <span
              key={term}
              className="border border-[#14151A] bg-[#F3F1EC] px-2 py-0.5 font-mono text-[11px] font-bold text-[#14151A]"
            >
              {term}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
