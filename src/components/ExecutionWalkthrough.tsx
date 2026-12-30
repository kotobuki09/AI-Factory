import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { renderInlineCode } from './InlineText';
import type { ExecutionStep, FlowBadgeKind } from '../types/visual_guides';

interface ExecutionWalkthroughProps {
  title: string;
  oneLineAnalogy: string;
  steps: [ExecutionStep, ExecutionStep, ExecutionStep, ExecutionStep];
  accent: string;
  accentEnd: string;
  softBg: string;
}

const BADGE_STYLE: Record<FlowBadgeKind, { bg: string; color: string; label: string }> = {
  INPUT: { bg: '#EEF2FF', color: '#1E40AF', label: 'ĐẦU VÀO · INPUT' },
  THINK: { bg: '#FFF4EF', color: '#C8431B', label: 'XỬ LÝ · PROCESS' },
  MEMORY: { bg: '#ECFEFC', color: '#0D766E', label: 'TRÍ NHỚ · MEMORY' },
  TOOL: { bg: '#E0F2FE', color: '#0369A1', label: 'CÔNG CỤ · TOOL' },
  GUARD: { bg: '#FFF1F3', color: '#A91D3A', label: 'RÀO CHẮN · GUARD' },
  VERIFY: { bg: '#FEF3C7', color: '#B45309', label: 'KIỂM LỖI · VERIFY' },
  OUTPUT: { bg: '#DCFCE7', color: '#15803D', label: 'ĐẦU RA · OUTPUT' },
};

export function ExecutionWalkthrough({
  title,
  oneLineAnalogy,
  steps,
  accent,
  accentEnd,
  softBg,
}: ExecutionWalkthroughProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const current = steps[activeIdx] ?? steps[0];
  const badge = BADGE_STYLE[current.badge];
  const progressPct = ((activeIdx + 1) / steps.length) * 100;

  return (
    <div className="space-y-4 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#14151A] sm:p-6">
      {/* Header + controls */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DFDCD3] pb-4">
        <div className="space-y-1">
          <div className="font-mono text-[11px] font-bold" style={{ color: accent }}>
            MÔ PHỎNG TỪNG BƯỚC · BÊN TRONG AGENT CHẠY THẾ NÀO?
          </div>
          <h3 className="text-lg font-extrabold text-[#14151A] sm:text-xl">{title}</h3>
          <p className="max-w-[74ch] text-xs leading-relaxed text-[#5E626E]">
            <strong className="text-[#14151A]">Hình dung nhanh:</strong> {renderInlineCode(oneLineAnalogy)}
          </p>
        </div>

        <div className="flex items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
            }}
            aria-label="Bước trước"
            className="inline-flex h-8 w-8 items-center justify-center border-[1.5px] border-[#14151A] bg-white text-[#14151A] hover:bg-[#F3F1EC]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1.5 border-[1.5px] border-[#14151A] px-3 font-mono text-[11px] font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundImage: `linear-gradient(120deg, ${accent} 0%, ${accentEnd} 100%)` }}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Tạm dừng' : 'Tự chạy'}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIdx((prev) => (prev + 1) % steps.length);
            }}
            aria-label="Bước tiếp"
            className="inline-flex h-8 w-8 items-center justify-center border-[1.5px] border-[#14151A] bg-white text-[#14151A] hover:bg-[#F3F1EC]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Animated step pipeline rail */}
      <div className="relative">
        <div className="mb-3 h-1.5 w-full bg-[#ECE9E1]">
          <div
            className="phase-rail-animated h-full transition-[width] duration-300"
            style={{
              width: `${progressPct}%`,
              backgroundImage: `linear-gradient(90deg, ${accent} 0%, ${accentEnd} 100%)`,
            }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            const st = BADGE_STYLE[step.badge];
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setActiveIdx(idx);
                }}
                className="flex flex-col items-start gap-1 border-[1.5px] p-3 text-left transition-all duration-200"
                style={{
                  borderColor: isActive ? accent : isDone ? '#0D766E' : '#DFDCD3',
                  backgroundColor: isActive ? softBg : '#FAF9F6',
                  boxShadow: isActive ? `2.5px 2.5px 0px ${accent}` : undefined,
                }}
              >
                <div className="flex w-full items-center justify-between gap-2 font-mono text-[10px] font-extrabold">
                  <span style={{ color: isActive ? accent : isDone ? '#0D766E' : '#5E626E' }}>
                    BƯỚC 0{step.stepNumber}
                  </span>
                  <span
                    className="px-1.5 py-[1px] text-[9px]"
                    style={{ backgroundColor: st.bg, color: st.color }}
                  >
                    {step.badge}
                  </span>
                </div>
                <span className="text-xs font-extrabold leading-snug text-[#14151A]">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active step inspector */}
      <div
        key={current.stepNumber}
        className="phase-stage-enter space-y-4 border-[1.5px] border-[#DFDCD3] bg-[#FAF9F6] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2 py-0.5 font-mono text-[11px] font-bold"
              style={{ backgroundColor: badge.bg, color: badge.color }}
            >
              {badge.label}
            </span>
            <h4 className="text-base font-extrabold text-[#14151A]">
              Bước {current.stepNumber}: {current.title}
            </h4>
          </div>
          <span className="font-mono text-[11px] font-bold tabular-nums text-[#5E626E]">
            {current.stepNumber} / {steps.length}
          </span>
        </div>

        <p className="border-l-[3px] pl-3 text-xs font-medium italic text-[#3B3E47]" style={{ borderColor: accent }}>
          Ví dụ đời thường: {renderInlineCode(current.analogy)}
        </p>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#DFDCD3] bg-white p-3">
            <div className="font-mono text-[10px] font-extrabold text-[#1E40AF]">1. ĐẦU VÀO BƯỚC NÀY</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#14151A]">
              {renderInlineCode(current.inputSample)}
            </p>
          </div>
          <div className="border border-[#14151A] bg-white p-3">
            <div className="font-mono text-[10px] font-extrabold" style={{ color: accent }}>
              2. BÊN TRONG XỬ LÝ GÌ?
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#14151A]">
              {renderInlineCode(current.internalAction)}
            </p>
          </div>
          <div className="border border-[#0D766E] bg-[#ECFEFC] p-3">
            <div className="font-mono text-[10px] font-extrabold text-[#0D766E]">3. KẾT QUẢ RA</div>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#14151A]">
              {renderInlineCode(current.outputSample)}
            </p>
          </div>
          <div className="border border-[#A91D3A] bg-[#FFF1F3] p-3">
            <div className="font-mono text-[10px] font-extrabold text-[#A91D3A]">4. RỦI RO NẾU BỎ QUA</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#14151A]">
              {renderInlineCode(current.failureRisk)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
