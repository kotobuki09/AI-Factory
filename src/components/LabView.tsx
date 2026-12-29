import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Download, Map, RotateCcw } from 'lucide-react';
import { LabHeroVisual, TrackComparisonDiagram } from './MangaSvgVisuals';
import { LabSimulator } from './simulators/LabSimulator';
import { DeepKnowledgePanel, GradedPracticePanel } from './LabDeepDivePanels';
import { renderInlineCode } from './InlineText';
import { copyTextToClipboard, downloadTextFile } from '../utils/clipboard';
import { getPhaseMeta } from '../data/phases';
import { FREE_TOOLS } from '../data/curriculum';
import { getLabDeepDive } from '../data/deep_dive';
import {
  BOSS_STATUS_META,
  LAB_ARTIFACTS,
  interpolateArtifact,
} from '../data/artifacts';
import {
  countLabChecks,
  createEmptyLabState,
  formatLabSummary,
  interpolatePrompt,
} from '../utils/storage';
import type { LabDeepState } from '../utils/deep_dive';
import type {
  BossChallengeStatus,
  GlobalProjectProfile,
  LabDefinition,
  LabProgressState,
} from '../types/curriculum';

interface LabViewProps {
  lab: LabDefinition;
  allLabs: LabDefinition[];
  labsState: Record<string, LabProgressState>;
  prevLab?: LabDefinition;
  nextLab?: LabDefinition;
  state: LabProgressState;
  deepState: LabDeepState;
  profile: GlobalProjectProfile;
  onUpdateState: (next: LabProgressState) => void;
  onUpdateDeepState: (updater: (prev: LabDeepState) => LabDeepState) => void;
  onNavigate: (route: string) => void;
  onNotify: (msg: string) => void;
}

const LEVEL_SEGMENTS = [1, 2, 3, 4, 5] as const;
const BOSS_STATUS_OPTIONS: BossChallengeStatus[] = ['none', 'in_progress', 'pass', 'excellent'];
const SECTION_ANCHORS = [
  { id: 'sec-concept', label: 'Bản chất' },
  { id: 'sec-deep', label: 'Chuyên sâu' },
  { id: 'sec-sim', label: 'Mô phỏng' },
  { id: 'sec-exp', label: 'A vs B' },
  { id: 'sec-ladder', label: 'Thực hành 3 tầng' },
  { id: 'sec-boss', label: 'Thử thách' },
  { id: 'sec-artifact', label: 'Mẫu .md' },
  { id: 'sec-check', label: 'Kiểm chứng' },
] as const;

export function LabView({
  lab,
  allLabs,
  labsState,
  prevLab,
  nextLab,
  state,
  deepState,
  profile,
  onUpdateState,
  onUpdateDeepState,
  onNavigate,
  onNotify,
}: LabViewProps) {
  const phase = getPhaseMeta(lab.phase);
  const deep = getLabDeepDive(lab.id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const effectiveTopic = state.topic.trim() || profile.personalTopic.trim();
  const effectiveTool = state.toolUsed.trim() || profile.primaryTool.trim();
  const doneCount = countLabChecks(state);

  const promptA = interpolatePrompt(lab.experiment.trackA.prompt, effectiveTopic);
  const promptB = interpolatePrompt(lab.experiment.trackB.prompt, effectiveTopic);

  const artifact = LAB_ARTIFACTS[lab.id];
  const artifactFileName = artifact ? artifact.filePath.split('/').pop() || 'template.md' : 'template.md';
  const renderedArtifact = artifact
    ? interpolateArtifact(artifact.content, profile, effectiveTopic, effectiveTool)
    : '';
  const currentBossStatus: BossChallengeStatus = state.bossStatus ?? 'none';

  const handleCopy = async (id: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    setCopiedId(ok ? id : null);
    onNotify(ok ? `Đã sao chép ${label}` : 'Không thể sao chép tự động');
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleDownloadArtifact = () => {
    if (!artifact) return;
    downloadTextFile(artifactFileName, renderedArtifact);
    onNotify(`Đã tải ${artifactFileName}`);
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleCheck = (index: number) => {
    const nextChecks = [...state.checks] as [boolean, boolean, boolean, boolean, boolean];
    nextChecks[index] = !nextChecks[index];
    onUpdateState({ ...state, checks: nextChecks });
  };

  const handleResetLab = () => {
    onUpdateState(createEmptyLabState());
    setConfirmReset(false);
    onNotify(`Đã đặt lại tiến độ ${lab.id.toUpperCase()}`);
  };

  const savedLabel = state.updatedAt
    ? new Date(state.updatedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <div>
      {/* Quick-Jump 13-Lab Strip */}
      <div className="border-b border-[#DFDCD3] bg-[#F3F1EC]">
        <div className="mx-auto flex max-w-[1400px] items-center gap-1.5 overflow-x-auto px-4 py-2 no-scrollbar sm:px-6">
          <span className="mr-1 shrink-0 font-mono text-[11px] font-bold text-[#5E626E]">
            NHẢY NHANH:
          </span>
          {allLabs.map((item) => {
            const p = getPhaseMeta(item.phase);
            const isCurrent = item.id === lab.id;
            const isDone = countLabChecks(labsState[item.id]) === 5;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                title={`Lab ${String(item.number).padStart(2, '0')} · ${item.title} (LV ${item.difficultyLevel})`}
                className={`inline-flex h-7 shrink-0 items-center gap-1 border px-2 font-mono text-[11px] font-bold tabular-nums transition-colors ${
                  isCurrent
                    ? 'border-[#14151A] text-white'
                    : isDone
                    ? 'border-[#0D766E] bg-[#ECFEFC] text-[#115E59]'
                    : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                }`}
                style={{ backgroundColor: isCurrent ? p.accent : undefined }}
              >
                {String(item.number).padStart(2, '0')}
                {isDone && !isCurrent && <Check className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
        <div className="border-t border-[#E5E1D8] bg-[#FAF9F6]">
          <div className="mx-auto flex max-w-[1400px] items-center gap-1.5 overflow-x-auto px-4 py-1.5 no-scrollbar sm:px-6">
            <span className="mr-1 shrink-0 font-mono text-[10px] font-bold text-[#5E626E]">
              TRONG BÀI:
            </span>
            {SECTION_ANCHORS.map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => jumpToSection(anchor.id)}
                className="shrink-0 border border-transparent px-2 py-0.5 text-[11px] font-semibold text-[#3B3E47] transition-colors hover:border-[#14151A] hover:bg-white hover:text-[#14151A]"
              >
                {anchor.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-[1400px] space-y-14 px-4 py-8 sm:px-6 sm:py-12">
        {/* SECTION 0: Hero Banner */}
        <section className="grid grid-cols-1 items-stretch gap-8 border-b-[1.5px] border-[#14151A] pb-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5E626E]">
                <span className="font-mono font-bold" style={{ color: phase.accent }}>
                  {phase.code} · {phase.subtitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-bold tabular-nums text-[#14151A]">
                  LAB {String(lab.number).padStart(2, '0')} / 13
                </span>
                <span aria-hidden="true">·</span>
                <span>{lab.duration}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#14151A]">
                  LV {lab.difficultyLevel} · {lab.difficulty}
                  <span className="inline-flex items-center gap-[2px]" aria-hidden="true">
                    {LEVEL_SEGMENTS.map((seg) => (
                      <span
                        key={seg}
                        className="inline-block h-2.5 w-1.5"
                        style={{
                          backgroundColor: seg <= lab.difficultyLevel ? phase.accent : '#E5E1D8',
                        }}
                      />
                    ))}
                  </span>
                </span>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14151A] sm:text-5xl">
                {lab.title}
              </h1>
              <p className="font-mono text-sm font-medium" style={{ color: phase.accent }}>
                {lab.englishSubtitle}
              </p>
              <p className="max-w-[66ch] text-base leading-relaxed text-[#3B3E47]">
                {renderInlineCode(lab.overview)}
              </p>
              <p className="text-xs text-[#5E626E]">
                Công cụ khuyên dùng: <strong className="text-[#14151A]">{lab.tools}</strong>
              </p>
            </div>

            {lab.milestoneNote && (
              <div
                className="border-[1.5px] p-4 text-sm font-semibold text-[#14151A]"
                style={{ borderColor: phase.accent, backgroundColor: phase.softBg }}
              >
                {renderInlineCode(lab.milestoneNote)}
              </div>
            )}

            {/* 3 Numbered Mission Objectives */}
            <div className="space-y-2.5 border-t border-[#DFDCD3] pt-4">
              <h2 className="font-mono text-xs font-bold text-[#5E626E]">MỤC TIÊU CẦN ĐẠT</h2>
              <ol className="space-y-2">
                {lab.objectives.map((obj, idx) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#14151A]">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[11px] font-bold text-white"
                      style={{ backgroundColor: phase.accent }}
                    >
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{renderInlineCode(obj)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <LabHeroVisual variant={lab.heroSvgVariant} accent={phase.accent} />
          </div>
        </section>

        {/* PART 01: Core Concept */}
        <section id="sec-concept" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
              PHẦN 01
            </div>
            <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">Bản chất bài học</h2>
            <p className="max-w-[74ch] text-base leading-relaxed text-[#3B3E47]">
              {renderInlineCode(lab.coreConcept.intro)}
            </p>
          </div>

          <TrackComparisonDiagram
            trackA={lab.coreConcept.trackAFlow}
            trackB={lab.coreConcept.trackBFlow}
            accent={phase.accent}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lab.coreConcept.cards.map((card) => (
              <div key={card.index} className="border-[1.5px] border-[#14151A] bg-white p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                    {card.index}
                  </span>
                  <span className="text-xs text-[#5E626E]">{card.term}</span>
                </div>
                <h3 className="mt-2 text-base font-extrabold text-[#14151A]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B3E47]">
                  {renderInlineCode(card.summary)}
                </p>
              </div>
            ))}
          </div>

          {/* Mentor Tip & Common Pitfall Strip */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border-[1.5px] border-[#0D766E] bg-[#ECFEFC] p-4">
              <div className="font-mono text-[11px] font-bold text-[#0D766E]">MẸO THỰC CHIẾN</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#14151A]">
                {renderInlineCode(lab.mentorTip)}
              </p>
            </div>
            <div className="border-[1.5px] border-[#A91D3A] bg-[#FFF1F3] p-4">
              <div className="font-mono text-[11px] font-bold text-[#A91D3A]">LỖI HAY GẶP</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#14151A]">
                {renderInlineCode(lab.commonPitfall)}
              </p>
            </div>
          </div>
        </section>

        {/* DEEP KNOWLEDGE, VOCABULARY, CONCEPT QUIZ & FAILURE PLAYBOOK */}
        {deep && (
          <DeepKnowledgePanel
            deep={deep}
            accent={phase.accent}
            softBg={phase.softBg}
            state={deepState}
            onSelectQuizOption={(qId, optIdx) =>
              onUpdateDeepState((prev) => ({
                ...prev,
                quizPicks: { ...prev.quizPicks, [qId]: optIdx },
              }))
            }
          />
        )}

        {/* PART 02: Interactive Simulator */}
        <section id="sec-sim" className="scroll-mt-24 space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
              PHẦN 02 · MÔ PHỎNG TƯƠNG TÁC
            </div>
            <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
              Thử ngay trước khi mở AI · {lab.simulatorMeta.title}
            </h2>
            <p className="max-w-[74ch] text-sm leading-relaxed text-[#5E626E]">
              {renderInlineCode(lab.simulatorMeta.instruction)}
            </p>
          </div>

          <div className="panel-editorial bg-halftone p-5 sm:p-6">
            <LabSimulator labId={lab.id} accent={phase.accent} />
          </div>
        </section>

        {/* PART 03: Side-by-Side Hands-on Experiment (A vs B) */}
        <section id="sec-exp" className="scroll-mt-24 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                PHẦN 03 · THÍ NGHIỆM ĐỐI CHIẾU
              </div>
              <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
                Tự tay thử A và B trên công cụ bạn chọn
              </h2>
              <p className="text-sm text-[#5E626E]">
                Gợi ý chủ đề: {lab.experiment.topicHint}
              </p>
            </div>
            <div className="text-xs text-[#5E626E]">
              Chủ đề đang gắn vào câu lệnh:{' '}
              <strong className="text-[#14151A]">
                {effectiveTopic || 'ôn thi môn Kinh tế vi mô (mặc định)'}
              </strong>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
            {/* Track A */}
            <div className="flex flex-col justify-between border-[1.5px] border-[#DFDCD3] bg-[#F3F1EC] p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <div className="font-mono text-xs font-bold text-[#5E626E]">
                    {lab.experiment.trackA.label}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#14151A]">
                    {lab.experiment.trackA.title}
                  </h3>
                </div>

                <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#3B3E47]">
                  {lab.experiment.trackA.steps.map((s) => (
                    <li key={s}>{renderInlineCode(s)}</li>
                  ))}
                </ol>

                <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-white">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#9CA3AF]">PROMPT A</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('promptA', promptA, 'Prompt Track A')}
                      className="inline-flex items-center gap-1.5 border border-[#4B5563] px-2.5 py-1 font-mono text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#14151A]"
                    >
                      {copiedId === 'promptA' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedId === 'promptA' ? 'Đã copy' : 'Copy'}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
                    {promptA}
                  </pre>
                </div>
              </div>

              <p className="mt-4 text-xs text-[#5E626E]">{renderInlineCode(lab.experiment.trackA.note)}</p>
            </div>

            {/* Track B */}
            <div className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#14151A] sm:p-6">
              <div className="space-y-4">
                <div>
                  <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                    {lab.experiment.trackB.label}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#14151A]">
                    {lab.experiment.trackB.title}
                  </h3>
                </div>

                <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#3B3E47]">
                  {lab.experiment.trackB.steps.map((s) => (
                    <li key={s}>{renderInlineCode(s)}</li>
                  ))}
                </ol>

                <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-white">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#93C5FD]">
                      PROMPT B (UPGRADED)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('promptB', promptB, 'Prompt Track B')}
                      className="inline-flex items-center gap-1.5 border border-[#6B7280] px-2.5 py-1 font-mono text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#14151A]"
                    >
                      {copiedId === 'promptB' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedId === 'promptB' ? 'Đã copy' : 'Copy'}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
                    {promptB}
                  </pre>
                </div>
              </div>

              <p className="mt-4 text-xs font-medium" style={{ color: phase.accent }}>
                {renderInlineCode(lab.experiment.trackB.note)}
              </p>
            </div>
          </div>

          {/* 3-TIER GRADED PRACTICE LADDER */}
          {deep && (
            <GradedPracticePanel
              deep={deep}
              accent={phase.accent}
              state={deepState}
              onToggleTier={(idx) =>
                onUpdateDeepState((prev) => {
                  const nextChecks = [...prev.tierChecks] as [boolean, boolean, boolean];
                  nextChecks[idx] = !nextChecks[idx];
                  return { ...prev, tierChecks: nextChecks };
                })
              }
            />
          )}

          {/* Non-templated Real-World Boss Challenge */}
          <div
            id="sec-boss"
            className="scroll-mt-24 border-[1.5px] border-[#14151A] bg-[#FAF9F6] p-5 shadow-[4px_4px_0px_#14151A] sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DFDCD3] pb-4">
              <div>
                <div className="font-mono text-xs font-extrabold" style={{ color: phase.accent }}>
                  THỬ THÁCH THỰC CHIẾN · LV {lab.difficultyLevel} · KHÔNG RẬP KHUÔN
                </div>
                <h3 className="mt-1 text-xl font-extrabold text-[#14151A]">
                  {renderInlineCode(lab.bossChallenge.title)}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Tự chấm trạng thái thử thách">
                <span className="mr-1 font-mono text-[10px] font-bold text-[#5E626E]">TỰ CHẤM:</span>
                {BOSS_STATUS_OPTIONS.map((status) => {
                  const meta = BOSS_STATUS_META[status];
                  const active = currentBossStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onUpdateState({ ...state, bossStatus: status })}
                      className="border-[1.5px] px-2.5 py-1 font-mono text-[11px] font-bold transition-colors"
                      style={{
                        borderColor: active ? meta.color : '#DFDCD3',
                        backgroundColor: active ? meta.bg : '#FFFFFF',
                        color: active ? meta.color : '#3B3E47',
                      }}
                    >
                      {meta.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="space-y-1">
                <div className="font-mono text-[11px] font-bold text-[#5E626E]">TÌNH HUỐNG THẬT</div>
                <p className="text-sm leading-relaxed text-[#14151A]">
                  {renderInlineCode(lab.bossChallenge.scenario)}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-mono text-[11px] font-bold text-[#5E626E]">RÀNG BUỘC KHÓ</div>
                <p className="text-sm leading-relaxed text-[#14151A]">
                  {renderInlineCode(lab.bossChallenge.constraint)}
                </p>
              </div>
              <div className="space-y-1">
                <div className="font-mono text-[11px] font-bold text-[#0D766E]">TIÊU CHÍ QUA MÀN</div>
                <p className="text-sm font-medium leading-relaxed text-[#14151A]">
                  {renderInlineCode(lab.bossChallenge.passCriteria)}
                </p>
              </div>
            </div>

            {artifact && (
              <div className="mt-5 border-t border-dashed border-[#DFDCD3] pt-4">
                <div className="mb-2.5 font-mono text-[11px] font-bold text-[#5E626E]">
                  THANG TỰ CHẤM 3 MỨC (RUBRIC)
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div className="border border-[#DFDCD3] bg-white p-3">
                    <div className="font-mono text-[10px] font-bold text-[#A91D3A]">CƠ BẢN / CHƯA ĐẠT</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3B3E47]">
                      {renderInlineCode(artifact.rubric.basic)}
                    </p>
                  </div>
                  <div className="border border-[#1E40AF] bg-[#EFF6FF] p-3">
                    <div className="font-mono text-[10px] font-bold text-[#1E40AF]">ĐẠT CHUẨN</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#14151A]">
                      {renderInlineCode(artifact.rubric.pass)}
                    </p>
                  </div>
                  <div className="border border-[#0D766E] bg-[#ECFEFC] p-3">
                    <div className="font-mono text-[10px] font-bold text-[#0D766E]">XUẤT SẮC</div>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-[#14151A]">
                      {renderInlineCode(artifact.rubric.excellent)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* PART 04: Output Showcase (Side-by-Side, NO tabs!) */}
        <section className="space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
              PHẦN 04 · ĐỐI CHIẾU KẾT QUẢ MẪU
            </div>
            <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
              Khác biệt thực tế giữa A và B
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
            <div className="flex flex-col justify-between border-[1.5px] border-[#DFDCD3] bg-[#F3F1EC] p-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[#A91D3A]">
                    {lab.showcase.trackA.label}
                  </span>
                  <span className="font-semibold text-[#5E626E]">{lab.showcase.trackA.verdict}</span>
                </div>
                <h3 className="mt-2 text-base font-extrabold text-[#14151A]">
                  {lab.showcase.trackA.outputTitle}
                </h3>
                <p className="mt-2 whitespace-pre-line border border-[#DFDCD3] bg-white p-3.5 text-sm leading-relaxed text-[#3B3E47]">
                  {renderInlineCode(lab.showcase.trackA.outputBody)}
                </p>
              </div>
              <ul className="mt-4 space-y-1.5 text-xs text-[#A91D3A]">
                {lab.showcase.trackA.issuesOrWins.map((item) => (
                  <li key={item}>– {renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-5 shadow-[3px_3px_0px_#14151A]">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono font-bold" style={{ color: phase.accent }}>
                    {lab.showcase.trackB.label}
                  </span>
                  <span className="font-semibold text-[#0D766E]">{lab.showcase.trackB.verdict}</span>
                </div>
                <h3 className="mt-2 text-base font-extrabold text-[#14151A]">
                  {lab.showcase.trackB.outputTitle}
                </h3>
                <p className="mt-2 whitespace-pre-line border border-[#DFDCD3] bg-[#FAF9F6] p-3.5 font-mono text-xs leading-relaxed text-[#14151A]">
                  {renderInlineCode(lab.showcase.trackB.outputBody)}
                </p>
              </div>
              <ul className="mt-4 space-y-1.5 text-xs font-medium text-[#0D766E]">
                {lab.showcase.trackB.issuesOrWins.map((item) => (
                  <li key={item}>+ {renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3-row quick comparison table */}
          <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-xs">
                  <th className="p-3.5 w-[26%]">Tiêu chí so sánh</th>
                  <th className="p-3.5 w-[37%] text-[#5E626E]">Track A (Baseline)</th>
                  <th className="p-3.5 w-[37%]" style={{ color: phase.accent }}>
                    Track B (Upgraded)
                  </th>
                </tr>
              </thead>
              <tbody>
                {lab.showcase.comparisonRows.map((row) => (
                  <tr key={row.criterion} className="border-b border-[#E5E1D8] last:border-b-0">
                    <td className="p-3.5 font-bold text-[#14151A]">{renderInlineCode(row.criterion)}</td>
                    <td className="p-3.5 text-[#5E626E]">{renderInlineCode(row.trackA)}</td>
                    <td className="p-3.5 font-semibold text-[#14151A]">{renderInlineCode(row.trackB)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* WORKSPACE STARTER FILE (.md) */}
        {artifact && (
          <section id="sec-artifact" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                  MẪU TỆP CHUẨN CHO WORKSPACE
                </div>
                <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
                  Tải ngay tệp khung cho Google Antigravity
                </h2>
                <p className="max-w-[74ch] text-sm text-[#5E626E]">
                  {renderInlineCode(artifact.purpose)} · Tự động gắn chủ đề cá nhân và công cụ bạn đã chọn.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('artifact', renderedArtifact, artifact.filePath)}
                  className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#14151A] transition-colors hover:bg-[#F3F1EC]"
                >
                  {copiedId === 'artifact' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === 'artifact' ? 'Đã copy' : 'Copy mẫu tệp'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadArtifact}
                  className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#0D766E] px-3.5 py-2 font-mono text-xs font-bold text-white transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải {artifactFileName}
                </button>
              </div>
            </div>

            <div className="border-[1.5px] border-[#14151A] bg-[#14151A] text-white shadow-[4px_4px_0px_#14151A]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2F3340] px-4 py-2.5 font-mono text-[11px]">
                <span className="font-bold text-[#93C5FD]">{artifact.filePath}</span>
                <span className="text-[#9CA3AF]">Markdown · UTF-8</span>
              </div>
              <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed text-[#E5E7EB]">
                {renderedArtifact}
              </pre>
            </div>
          </section>
        )}

        {/* PART 05 & 06: Verification Checklist & Reflection */}
        <section id="sec-check" className="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Checklist */}
          <div className="panel-editorial p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-[#DFDCD3] pb-3">
              <div>
                <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                  PHẦN 05 · XÁC MINH HOÀN THÀNH
                </div>
                <h2 className="mt-1 text-xl font-extrabold text-[#14151A]">
                  5 việc cần hoàn thành
                </h2>
              </div>
              <span className="font-mono text-lg font-extrabold tabular-nums text-[#14151A]">
                {doneCount} / 5
              </span>
            </div>

            <ul className="space-y-2.5">
              {lab.checklist.map((item, idx) => {
                const checked = state.checks[idx];
                return (
                  <li key={item}>
                    <label className="flex cursor-pointer items-start gap-3 border-[1.5px] border-[#DFDCD3] bg-[#FAF9F6] p-3 transition-colors hover:border-[#14151A]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheck(idx)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#14151A]"
                      />
                      <span className={`text-sm leading-relaxed ${checked ? 'font-semibold text-[#14151A] line-through opacity-70' : 'text-[#14151A]'}`}>
                        {renderInlineCode(item)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Reflection & Submission */}
          <div className="panel-editorial p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-[#DFDCD3] pb-3">
              <div>
                <div className="font-mono text-xs font-bold" style={{ color: phase.accent }}>
                  PHẦN 06 · PHẢN TƯ NHANH & NỘP BÀI
                </div>
                <h2 className="mt-1 text-xl font-extrabold text-[#14151A]">
                  Ghi lại điều bạn rút ra
                </h2>
              </div>
              {savedLabel && (
                <span className="font-mono text-[11px] text-[#0D766E]">Đã lưu {savedLabel}</span>
              )}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#3B3E47]">Chủ đề cá nhân</span>
                  <input
                    type="text"
                    value={state.topic}
                    onChange={(e) => onUpdateState({ ...state, topic: e.target.value })}
                    placeholder={profile.personalTopic || 'Kế thừa từ Bản đồ'}
                    className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-sm text-[#14151A]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#3B3E47]">Công cụ đã sử dụng</span>
                  <select
                    value={state.toolUsed || effectiveTool}
                    onChange={(e) => onUpdateState({ ...state, toolUsed: e.target.value })}
                    className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-sm text-[#14151A]"
                  >
                    {FREE_TOOLS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {lab.id === 'lab04' && (
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#0D766E]">
                    Baseline Metric (ghi số phút tự làm thủ công để đối chiếu ở Lab 12)
                  </span>
                  <input
                    type="text"
                    value={state.baselineMetric ?? ''}
                    onChange={(e) => onUpdateState({ ...state, baselineMetric: e.target.value })}
                    placeholder="Ví dụ: 35 phút/lần tra cứu quy chế + tóm tắt"
                    className="w-full border-[1.5px] border-[#0D766E] bg-[#ECFEFC] px-3 py-2 text-sm text-[#14151A]"
                  />
                </label>
              )}

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#3B3E47]">{renderInlineCode(lab.reflectionPrompt)}</span>
                <textarea
                  rows={4}
                  value={state.reflection}
                  onChange={(e) => onUpdateState({ ...state, reflection: e.target.value })}
                  placeholder="Viết 2–3 dòng ngắn gọn về điều bạn tự quan sát được sau khi chạy A vs. B và thử thách thực chiến..."
                  className="w-full border-[1.5px] border-[#14151A] bg-white p-3 text-sm leading-relaxed text-[#14151A]"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'summary',
                      formatLabSummary(lab, state, profile),
                      `báo cáo ${lab.id.toUpperCase()}`
                    )
                  }
                  className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: phase.accent }}
                >
                  {copiedId === 'summary' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedId === 'summary' ? 'Đã sao chép báo cáo' : 'Copy tóm tắt nộp bài'}
                </button>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 border-[1.5px] border-[#DFDCD3] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#5E626E] hover:border-[#14151A] hover:text-[#14151A]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Đặt lại lab
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetLab}
                      className="border-[1.5px] border-[#A91D3A] bg-[#A91D3A] px-3 py-2 text-xs font-bold text-white"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="border border-[#DFDCD3] bg-white px-3 py-2 text-xs font-semibold text-[#3B3E47]"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Lab Navigator */}
        <nav
          aria-label="Điều hướng giữa các lab"
          className="grid grid-cols-1 gap-3 border-t-[1.5px] border-[#14151A] pt-8 sm:grid-cols-3"
        >
          <div>
            {prevLab && (
              <button
                type="button"
                onClick={() => onNavigate(prevLab.id)}
                className="flex w-full items-center gap-3 border-[1.5px] border-[#14151A] bg-white p-4 text-left transition-colors hover:bg-[#F3F1EC]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-[#5E626E]">BÀI TRƯỚC</div>
                  <div className="truncate text-sm font-bold text-[#14151A]">
                    Lab {String(prevLab.number).padStart(2, '0')} · {prevLab.title}
                  </div>
                </div>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="flex w-full items-center justify-center gap-2 border-[1.5px] border-[#14151A] bg-[#F3F1EC] p-4 text-sm font-extrabold text-[#14151A] transition-colors hover:bg-[#E5E1D8]"
          >
            <Map className="h-4 w-4" />
            Bản đồ nhiệm vụ
          </button>

          <div>
            {nextLab && (
              <button
                type="button"
                onClick={() => onNavigate(nextLab.id)}
                className="flex w-full items-center justify-end gap-3 border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-right text-white transition-colors hover:bg-[#1E40AF] hover:border-[#1E40AF]"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-[#CBD5E1]">BÀI TIẾP THEO</div>
                  <div className="truncate text-sm font-bold">
                    Lab {String(nextLab.number).padStart(2, '0')} · {nextLab.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            )}
          </div>
        </nav>
      </article>
    </div>
  );
}
