import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Download, FolderTree, ShieldAlert } from 'lucide-react';
import { renderInlineCode } from './InlineText';
import { CodeBlock } from './CodeBlock';
import { StudyNoticeBanner } from './StudyNoticeBanner';
import { downloadTextFile } from '../utils/clipboard';
import {
  MAJOR_BLUEPRINTS,
  type ArchitectureLevel,
  type MajorBlueprint,
  type MistakeRisk,
  type SourceComplexity,
  type TaskFrequency,
} from '../data/blueprints';
import { recommendArchitecture } from '../utils/blueprints';
import type { GlobalProjectProfile } from '../types/curriculum';

interface BlueprintsViewProps {
  profile: GlobalProjectProfile;
  onApplyBlueprint: (blueprint: MajorBlueprint) => void;
  onOpenLab: (labId: string) => void;
  onBackToMap: () => void;
  onNotify: (msg: string) => void;
}

const LEVEL_STYLES: Record<ArchitectureLevel, { accent: string; softBg: string; shortLabel: string }> = {
  prompt: { accent: '#1E40AF', softBg: '#EFF6FF', shortLabel: 'Cấp 1 · Prompt' },
  skill: { accent: '#0D766E', softBg: '#ECFEFC', shortLabel: 'Cấp 2 · Skill File' },
  rag: { accent: '#B45309', softBg: '#FFFBEB', shortLabel: 'Cấp 3 · RAG / Grounding' },
  agent: { accent: '#A91D3A', softBg: '#FFF1F3', shortLabel: 'Cấp 4 · Agent Workspace' },
};

const FREQUENCY_OPTIONS: { value: TaskFrequency; label: string; hint: string }[] = [
  { value: 'once', label: '1 lần', hint: 'Việc phát sinh rồi thôi' },
  { value: 'sometimes', label: 'Thỉnh thoảng', hint: 'Mỗi tháng vài lần' },
  { value: 'weekly', label: 'Hằng tuần', hint: 'Lặp đều theo môn/việc' },
];

const SOURCE_OPTIONS: { value: SourceComplexity; label: string; hint: string }[] = [
  { value: 'none', label: 'Không cần file', hint: 'Chỉ hỏi đáp ngắn' },
  { value: 'few_files', label: '1–3 file riêng', hint: 'PDF, slide, đề bài' },
  { value: 'multi_tools', label: 'Nhiều file + công cụ', hint: 'Cần phối hợp cả thư mục' },
];

const RISK_OPTIONS: { value: MistakeRisk; label: string; hint: string }[] = [
  { value: 'low', label: 'Thấp', hint: 'Sai sửa lại dễ dàng' },
  { value: 'medium', label: 'Trung bình', hint: 'Ảnh hưởng điểm / tiến độ' },
  { value: 'high', label: 'Cao', hint: 'Sai số liệu / lộ dữ liệu' },
];

export function BlueprintsView({
  profile,
  onApplyBlueprint,
  onOpenLab,
  onBackToMap,
  onNotify,
}: BlueprintsViewProps) {
  const [frequency, setFrequency] = useState<TaskFrequency>('weekly');
  const [sources, setSources] = useState<SourceComplexity>('multi_tools');
  const [risk, setRisk] = useState<MistakeRisk>('high');
  const [majorFilter, setMajorFilter] = useState<string>('all');

  const recommendation = recommendArchitecture(frequency, sources, risk);
  const recStyle = LEVEL_STYLES[recommendation.level];

  const visibleBlueprints =
    majorFilter === 'all'
      ? MAJOR_BLUEPRINTS
      : MAJOR_BLUEPRINTS.filter((bp) => bp.id === majorFilter);

  return (
    <div className="mx-auto max-w-[1400px] space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      {/* Header / Intro */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#5E626E] transition-colors hover:text-[#14151A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Bản đồ nhiệm vụ
        </button>

        <div className="grid grid-cols-1 items-end gap-6 border-b-[1.5px] border-[#14151A] pb-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
              <span className="text-[#0D766E]">XƯỞNG THIẾT KẾ</span>
              <span className="text-[#9CA3AF]">·</span>
              <span className="text-[#5E626E]">CHỌN ĐÚNG KIẾN TRÚC & BẢN MẪU THEO NGÀNH</span>
            </div>
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14151A] sm:text-4xl">
              Chọn đúng cấp độ xây AI & lấy bản vẽ theo chuyên ngành
            </h1>
            <p className="max-w-[68ch] text-base leading-relaxed text-[#3B3E47]">
              Không phải bài toán nào cũng cần dựng Agent phức tạp. Trả lời 3 câu hỏi ngắn để tránh làm thừa, sau đó tham khảo 1 trong 6 bản vẽ gợi ý rồi tùy biến theo bài toán riêng của bạn.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <div className="inline-block border-[1.5px] border-[#14151A] bg-white px-4 py-3 text-left shadow-[3px_3px_0px_#0D766E]">
              <div className="font-mono text-[11px] font-bold text-[#5E626E]">DỰ ÁN ĐANG GẮN</div>
              <div className="mt-1 max-w-[30ch] truncate text-sm font-extrabold text-[#14151A]">
                {profile.personalTopic.trim() || 'Chưa đặt chủ đề'}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#0D766E]">
                {profile.primaryTool} · Mốc {profile.baselineTimeMinutes || '—'} phút
              </div>
            </div>
          </div>
        </div>
        <StudyNoticeBanner variant="compact" accent="#0D766E" />
      </section>

      {/* Section 1: 3-Question Architecture Recommender */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-[#14151A] sm:text-2xl">
              1. Bộ chọn kiến trúc 30 giây
            </h2>
            <p className="mt-1 text-sm text-[#5E626E]">
              Thử đổi 3 lựa chọn bên dưới để thấy khi nào nên dừng ở 1 Prompt gọn và khi nào mới cần Workspace đầy đủ.
            </p>
          </div>
          <span className="font-mono text-xs font-bold text-[#14151A]">
            4 CẤP ĐỘ: PROMPT → SKILL → RAG → AGENT
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 3 Selector Controls */}
          <div className="space-y-5 border-[1.5px] border-[#14151A] bg-white p-5 lg:col-span-7 sm:p-6">
            <fieldset className="space-y-2.5">
              <legend className="font-mono text-xs font-bold text-[#14151A]">
                CÂU 1 · TẦN SUẤT LẶP LẠI
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {FREQUENCY_OPTIONS.map((opt) => {
                  const active = frequency === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFrequency(opt.value)}
                      className={`border-[1.5px] p-3 text-left transition-colors ${
                        active
                          ? 'border-[#14151A] bg-[#14151A] text-white'
                          : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#14151A] hover:border-[#14151A]'
                      }`}
                    >
                      <div className="text-sm font-extrabold">{opt.label}</div>
                      <div
                        className={`mt-0.5 text-xs ${
                          active ? 'text-[#DFDCD3]' : 'text-[#5E626E]'
                        }`}
                      >
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="font-mono text-xs font-bold text-[#14151A]">
                CÂU 2 · NGUỒN DỮ LIỆU & CÔNG CỤ
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {SOURCE_OPTIONS.map((opt) => {
                  const active = sources === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSources(opt.value)}
                      className={`border-[1.5px] p-3 text-left transition-colors ${
                        active
                          ? 'border-[#14151A] bg-[#14151A] text-white'
                          : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#14151A] hover:border-[#14151A]'
                      }`}
                    >
                      <div className="text-sm font-extrabold">{opt.label}</div>
                      <div
                        className={`mt-0.5 text-xs ${
                          active ? 'text-[#DFDCD3]' : 'text-[#5E626E]'
                        }`}
                      >
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="space-y-2.5">
              <legend className="font-mono text-xs font-bold text-[#14151A]">
                CÂU 3 · RỦI RO NẾU AI SAI
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {RISK_OPTIONS.map((opt) => {
                  const active = risk === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRisk(opt.value)}
                      className={`border-[1.5px] p-3 text-left transition-colors ${
                        active
                          ? 'border-[#14151A] bg-[#14151A] text-white'
                          : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#14151A] hover:border-[#14151A]'
                      }`}
                    >
                      <div className="text-sm font-extrabold">{opt.label}</div>
                      <div
                        className={`mt-0.5 text-xs ${
                          active ? 'text-[#DFDCD3]' : 'text-[#5E626E]'
                        }`}
                      >
                        {opt.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Quick 4-tier ladder comparison strip */}
            <div className="grid grid-cols-2 gap-2 border-t border-dashed border-[#DFDCD3] pt-4 sm:grid-cols-4">
              {(['prompt', 'skill', 'rag', 'agent'] as ArchitectureLevel[]).map((lv) => {
                const isActive = recommendation.level === lv;
                const style = LEVEL_STYLES[lv];
                return (
                  <div
                    key={lv}
                    className={`border px-2.5 py-2 font-mono text-[11px] font-bold ${
                      isActive ? 'border-[#14151A] text-[#14151A]' : 'border-[#ECE9E1] text-[#8E929E]'
                    }`}
                    style={{
                      backgroundColor: isActive ? style.softBg : '#FAF9F6',
                      borderLeftWidth: isActive ? '4px' : '1px',
                      borderLeftColor: isActive ? style.accent : '#ECE9E1',
                    }}
                  >
                    {style.shortLabel}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Result Card */}
          <div
            className="flex flex-col justify-between gap-5 border-[1.5px] border-[#14151A] bg-white p-5 lg:col-span-5 sm:p-6"
            style={{ boxShadow: `4px 4px 0px ${recStyle.accent}` }}
          >
            <div className="space-y-4">
              <div
                className="inline-block border-[1.5px] border-[#14151A] px-2.5 py-1 font-mono text-xs font-extrabold text-white"
                style={{ backgroundColor: recStyle.accent }}
              >
                {recommendation.badge}
              </div>

              <h3 className="text-xl font-extrabold leading-snug text-[#14151A]">
                {recommendation.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#3B3E47]">
                {renderInlineCode(recommendation.summary)}
              </p>

              <div className="space-y-2 border-t border-[#ECE9E1] pt-3 text-xs">
                <div>
                  <span className="font-mono font-bold text-[#5E626E]">BỘ CÔNG CỤ ĐỀ XUẤT: </span>
                  <span className="font-bold text-[#14151A]">{recommendation.recommendedTools}</span>
                </div>
                <div className="border-l-[3px] border-[#A91D3A] bg-[#FFF1F3] p-2.5 text-[#3B3E47]">
                  <span className="font-bold text-[#A91D3A]">Bẫy cần tránh: </span>
                  {renderInlineCode(recommendation.avoidTrap)}
                </div>
                <div className="flex items-start gap-2 bg-[#F3F1EC] p-2.5 font-mono text-[11px] text-[#14151A]">
                  <FolderTree className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5E626E]" />
                  <span>{renderInlineCode(recommendation.folderHint)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#DFDCD3] pt-4">
              <div className="font-mono text-[11px] font-bold text-[#5E626E]">
                MỞ NGAY CÁC BÀI CẦN LÀM TRƯỚC:
              </div>
              <div className="flex flex-wrap gap-2">
                {recommendation.recommendedLabs.map((labId) => (
                  <button
                    key={labId}
                    type="button"
                    onClick={() => onOpenLab(labId)}
                    className="inline-flex items-center gap-1 border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-2.5 py-1.5 font-mono text-xs font-bold text-[#14151A] transition-colors hover:bg-[#14151A] hover:text-white"
                  >
                    {labId.toUpperCase()}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 6 Major-Specific Blueprints */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#14151A] pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#14151A] sm:text-2xl">
              2. Sáu bản vẽ Agent mẫu theo khối ngành
            </h2>
            <p className="mt-1 text-sm text-[#5E626E]">
              Chọn đúng ngành gần bạn nhất, áp dụng làm dự án cá nhân 1 chạm hoặc tải file Markdown về dựng thư mục thật trên máy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo khối ngành">
            <button
              type="button"
              onClick={() => setMajorFilter('all')}
              className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                majorFilter === 'all'
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
              }`}
            >
              Tất cả ngành
            </button>
            {MAJOR_BLUEPRINTS.map((bp) => {
              const active = majorFilter === bp.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setMajorFilter(bp.id)}
                  className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#14151A] text-white'
                      : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                  }`}
                  style={{ backgroundColor: active ? bp.accent : undefined }}
                >
                  {bp.shortMajor}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleBlueprints.map((bp) => {
            const levelMeta = LEVEL_STYLES[bp.recommendedLevel];
            const isApplied = profile.personalTopic === bp.topicPreset;

            return (
              <article
                key={bp.id}
                className="flex h-full flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-5 sm:p-6"
                style={{ boxShadow: isApplied ? `4px 4px 0px ${bp.accent}` : undefined }}
              >
                <div className="space-y-4">
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE9E1] pb-3">
                    <span className="font-mono text-xs font-extrabold" style={{ color: bp.accent }}>
                      {bp.major.toUpperCase()}
                    </span>
                    <span
                      className="border border-[#14151A] px-2 py-0.5 font-mono text-[11px] font-bold"
                      style={{ backgroundColor: levelMeta.softBg, color: levelMeta.accent }}
                    >
                      {levelMeta.shortLabel}
                    </span>
                  </div>

                  {/* Title & Problem */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-extrabold leading-snug text-[#14151A]">
                      {bp.agentTitle}
                    </h3>
                    <p className="font-mono text-[11px] text-[#5E626E]">
                      Ghép công cụ: {bp.toolCombo}
                    </p>
                    <p className="text-sm leading-relaxed text-[#3B3E47]">{bp.problem}</p>
                  </div>

                  {/* Monospace Folder Tree */}
                  <CodeBlock
                    code={bp.folderTree}
                    label="CẤU TRÚC THƯ MỤC ĐỀ XUẤT"
                    language="TREE"
                    variant="default"
                    accent={bp.accent}
                    accentEnd={levelMeta.accent}
                    notifyLabel={`cấu trúc ${bp.shortMajor}`}
                    onNotify={onNotify}
                  />

                  {/* Metrics */}
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] font-bold text-[#5E626E]">
                      3 CHỈ SỐ ĐO HIỆU QUẢ (MỐC THỦ CÔNG ~{bp.baselineMinutes} PHÚT)
                    </div>
                    <ul className="space-y-1 text-xs text-[#3B3E47]">
                      {bp.metricsToTrack.map((metric) => (
                        <li key={metric} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0"
                            style={{ backgroundColor: bp.accent }}
                            aria-hidden="true"
                          />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Critical Guardrail */}
                  <div className="flex items-start gap-2.5 border-l-[3px] border-[#A91D3A] bg-[#FFF1F3] p-3 text-xs leading-relaxed text-[#3B3E47]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A91D3A]" />
                    <div>
                      <span className="font-bold text-[#A91D3A]">Rào chắn sống còn: </span>
                      {renderInlineCode(bp.criticalGuardrail)}
                    </div>
                  </div>

                  {/* First Experiment */}
                  <div className="bg-[#F3F1EC] p-3 text-xs leading-relaxed text-[#14151A]">
                    <span className="font-mono font-bold text-[#0D766E]">
                      THỬ NGHIỆM ĐẦU TIÊN HÔM NAY:{' '}
                    </span>
                    {renderInlineCode(bp.firstExperiment)}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#ECE9E1] pt-4">
                  <button
                    type="button"
                    onClick={() => onApplyBlueprint(bp)}
                    className={`inline-flex flex-1 items-center justify-center gap-2 border-[1.5px] border-[#14151A] px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      isApplied
                        ? 'bg-[#0D766E] text-white'
                        : 'bg-[#14151A] text-white hover:bg-[#1E40AF] hover:border-[#1E40AF]'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Đang dùng làm dự án của tôi
                      </>
                    ) : (
                      'Áp dụng làm dự án của tôi'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      downloadTextFile(`${bp.id}-blueprint.md`, bp.markdownContent);
                      onNotify(`Đã tải ${bp.id}-blueprint.md`);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-3.5 py-2.5 text-xs font-bold text-[#14151A] whitespace-nowrap transition-colors hover:bg-[#F3F1EC]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Tải BLUEPRINT.md
                  </button>

                  {isApplied && (
                    <button
                      type="button"
                      onClick={() => onOpenLab('lab01')}
                      className="inline-flex items-center gap-1 border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs font-bold text-[#14151A] whitespace-nowrap hover:bg-[#F3F1EC]"
                    >
                      Mở Lab 01
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
