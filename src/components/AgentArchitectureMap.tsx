import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENT_ARCHITECTURE_NODES } from '../data/visual_guides';
import { getPhaseMeta } from '../data/phases';
import type { ArchitectureNode } from '../types/visual_guides';

interface AgentArchitectureMapProps {
  activeSlotId?: string;
  currentLabId?: string;
  mode?: 'full' | 'compact';
  onOpenLab: (labId: string) => void;
}

const STAGE_COLUMNS = [
  { col: 1, title: '01 · ĐẦU VÀO', subtitle: 'Giao việc rõ' },
  { col: 2, title: '02 · TRI THỨC', subtitle: 'Chọn nguồn sạch' },
  { col: 3, title: '03 · HỆ THỐNG', subtitle: 'Nhớ & chạy mượt' },
  { col: 4, title: '04 · TIN CẬY', subtitle: 'An toàn & bàn giao' },
] as const;

export function AgentArchitectureMap({
  activeSlotId,
  currentLabId,
  mode = 'full',
  onOpenLab,
}: AgentArchitectureMapProps) {
  const defaultNodeId = activeSlotId ?? AGENT_ARCHITECTURE_NODES[0].id;
  const [selectedId, setSelectedId] = useState<string>(defaultNodeId);
  const effectiveSelectedId =
    AGENT_ARCHITECTURE_NODES.some((n) => n.id === selectedId) ? selectedId : defaultNodeId;

  const selectedNode: ArchitectureNode =
    AGENT_ARCHITECTURE_NODES.find((n) => n.id === effectiveSelectedId) ??
    AGENT_ARCHITECTURE_NODES[0];
  const selectedPhase = getPhaseMeta(selectedNode.phaseId);

  if (mode === 'compact') {
    return (
      <div className="border-[1.5px] border-[#14151A] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] font-bold text-[#5E626E]">
              BẢN ĐỒ TỔNG THỂ · BẠN ĐANG LẮP MẢNH NÀO?
            </div>
            <p className="mt-0.5 text-xs text-[#3B3E47]">
              Bấm vào bất kỳ ô nào để xem vai trò của từng bộ phận trong con AI Agent hoàn chỉnh.
            </p>
          </div>
          {activeSlotId && (
            <span
              className="font-mono text-[11px] font-bold"
              style={{ color: getPhaseMeta(AGENT_ARCHITECTURE_NODES.find((n) => n.id === activeSlotId)?.phaseId ?? 1).accent }}
            >
              Đang học: {AGENT_ARCHITECTURE_NODES.find((n) => n.id === activeSlotId)?.label}
            </span>
          )}
        </div>

        {/* Connected 8-slot pipeline strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {AGENT_ARCHITECTURE_NODES.map((node, idx) => {
            const phase = getPhaseMeta(node.phaseId);
            const isCurrent = node.id === activeSlotId;
            const isSelected = node.id === effectiveSelectedId;
            return (
              <div key={node.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className="flex w-full flex-col justify-between border-[1.5px] p-2.5 text-left transition-all duration-200"
                  style={{
                    borderColor: isCurrent || isSelected ? phase.accent : '#DFDCD3',
                    backgroundColor: isCurrent ? phase.softBg : isSelected ? '#FAF9F6' : '#FFFFFF',
                    boxShadow: isCurrent ? `2.5px 2.5px 0px ${phase.accent}` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between gap-1 font-mono text-[10px] font-extrabold">
                    <span style={{ color: phase.accent }}>0{node.order}</span>
                    {isCurrent && (
                      <span
                        className="px-1 text-[9px] text-white"
                        style={{ backgroundColor: phase.accent }}
                      >
                        ĐÂY
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-[11px] font-bold leading-snug text-[#14151A]">
                    {node.label}
                  </div>
                  <div className="mt-1 font-mono text-[9px] text-[#5E626E]">
                    {node.labIds.map((id) => id.replace('lab', 'L')).join(' · ')}
                  </div>
                </button>
                {idx < AGENT_ARCHITECTURE_NODES.length - 1 && (
                  <span
                    className="pointer-events-none hidden items-center px-0.5 text-[#9CA3AF] lg:flex"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected slot explanation strip */}
        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#DFDCD3] pt-3"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
              <span style={{ color: selectedPhase.accent }}>{selectedNode.techLabel}</span>
              <span className="text-[#9CA3AF]">·</span>
              <span className="text-[#14151A]">{selectedNode.label}</span>
            </div>
            <p className="text-xs text-[#3B3E47]">
              <strong className="text-[#14151A]">Ví dụ đời thường:</strong> {selectedNode.analogy}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedNode.labIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onOpenLab(id)}
                className="inline-flex items-center gap-1 border-[1.5px] px-2.5 py-1 font-mono text-[11px] font-bold transition-colors"
                style={{
                  borderColor: selectedPhase.accent,
                  backgroundColor: id === currentLabId ? selectedPhase.accent : '#FFFFFF',
                  color: id === currentLabId ? '#FFFFFF' : selectedPhase.accent,
                }}
              >
                {id.toUpperCase()}
                {id !== currentLabId && <ArrowRight className="h-3 w-3" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label="Sơ đồ kiến trúc tổng thể Personal AI Agent"
      className="space-y-5 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[5px_5px_0px_#14151A] sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DFDCD3] pb-4">
        <div className="space-y-1.5">
          <div className="font-mono text-xs font-bold text-[#1E40AF]">
            BỨC TRANH LỚN · 13 BÀI GHÉP THÀNH 1 CON AGENT THẬT
          </div>
          <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            Xem cách mọi mảnh ghép nối với nhau
          </h2>
          <p className="max-w-[72ch] text-sm text-[#5E626E]">
            Mỗi bài Lab không đứng lẻ một mình — nó là một linh kiện thật trong dây chuyền xử lý của trợ lý AI. Bấm vào từng khối để xem ví dụ đời thường và mở thẳng bài Lab tương ứng.
          </p>
        </div>
        <span className="border border-[#DFDCD3] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[11px] font-bold text-[#14151A]">
          8 linh kiện · 13 bài Lab
        </span>
      </div>

      {/* 4-column visual flow board with animated connectors */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STAGE_COLUMNS.map((stage, stageIdx) => {
          const nodes = AGENT_ARCHITECTURE_NODES.filter((n) => n.col === stage.col);
          return (
            <div key={stage.col} className="relative flex flex-col gap-3">
              <div className="flex items-baseline justify-between border-b-[1.5px] border-[#14151A] pb-1.5">
                <span className="font-mono text-[11px] font-extrabold text-[#14151A]">
                  {stage.title}
                </span>
                <span className="text-[11px] text-[#5E626E]">{stage.subtitle}</span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {nodes.map((node) => {
                  const phase = getPhaseMeta(node.phaseId);
                  const active = node.id === effectiveSelectedId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className="flex flex-1 flex-col justify-between border-[1.5px] p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5"
                      style={{
                        borderColor: active ? phase.accent : '#DFDCD3',
                        backgroundColor: active ? phase.softBg : '#FAF9F6',
                        boxShadow: active ? `3.5px 3.5px 0px ${phase.accent}` : undefined,
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-extrabold">
                          <span style={{ color: phase.accent }}>
                            {String(node.order).padStart(2, '0')} · {node.techLabel}
                          </span>
                        </div>
                        <div className="mt-1.5 text-sm font-extrabold leading-snug text-[#14151A]">
                          {node.label}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E626E]">
                          {node.analogy}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {node.labIds.map((labId) => (
                          <span
                            key={labId}
                            className="border px-1.5 py-0.5 font-mono text-[10px] font-bold"
                            style={{
                              borderColor: phase.borderTint,
                              backgroundColor: '#FFFFFF',
                              color: phase.accent,
                            }}
                          >
                            {labId.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {stageIdx < STAGE_COLUMNS.length - 1 && (
                <div
                  className="pointer-events-none hidden items-center justify-center lg:absolute lg:-right-4 lg:top-1/2 lg:z-10 lg:flex lg:-translate-y-1/2"
                  aria-hidden="true"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M1 8H13"
                      stroke="#14151A"
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                      className="animate-dash-flow"
                    />
                    <path d="M9.5 4L14 8L9.5 12" stroke="#14151A" strokeWidth="1.5" fill="none" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Live node detail inspector */}
      <div
        className="phase-theme-surface grid grid-cols-1 items-center gap-4 border-[1.5px] p-4 sm:p-5 lg:grid-cols-12"
        style={{ borderColor: selectedPhase.accent, backgroundColor: selectedPhase.softBg }}
      >
        <div className="space-y-1.5 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-extrabold">
            <span
              className="px-2 py-0.5 text-white"
              style={{ backgroundImage: selectedPhase.gradient }}
            >
              LINH KIỆN 0{selectedNode.order}
            </span>
            <span style={{ color: selectedPhase.accent }}>{selectedNode.techLabel}</span>
            <span className="text-[#9CA3AF]">·</span>
            <span className="text-[#14151A]">{selectedNode.label}</span>
          </div>
          <p className="text-sm font-medium leading-relaxed text-[#14151A]">
            {selectedNode.roleSummary}
          </p>
          <p className="text-xs text-[#3B3E47]">
            <strong className="text-[#14151A]">Hình dung đơn giản:</strong> {selectedNode.analogy}
          </p>
        </div>

        <div className="flex flex-wrap justify-start gap-2 lg:col-span-4 lg:justify-end">
          {selectedNode.labIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenLab(id)}
              className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] px-3.5 py-2 font-mono text-xs font-bold text-white shadow-[2.5px_2.5px_0px_#14151A] transition-transform hover:-translate-y-0.5"
              style={{ backgroundImage: selectedPhase.gradient }}
            >
              Mở {id.toUpperCase()}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
