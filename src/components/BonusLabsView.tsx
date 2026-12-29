import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { BONUS_LABS, type BonusLabId } from '../data/bonus_labs';
import {
  ChatToSchemaExtractor,
  FrictionLogBuilder,
  ModelSelectorQuiz,
  PromptDebuggerLab,
} from './simulators/BonusSimulators';
import { renderInlineCode } from './InlineText';
import { copyTextToClipboard, downloadTextFile } from '../utils/clipboard';
import { interpolatePrompt } from '../utils/storage';
import {
  countBonusChecks,
  countCompletedBonusLabs,
  createEmptyBonusState,
  type BonusProgressState,
} from '../utils/bonus';
import type { GlobalProjectProfile } from '../types/curriculum';

interface BonusLabsViewProps {
  profile: GlobalProjectProfile;
  bonusState: BonusProgressState;
  onUpdateBonusState: (
    updater: BonusProgressState | ((prev: BonusProgressState) => BonusProgressState)
  ) => void;
  onNavigate: (route: string) => void;
  onNotify: (msg: string) => void;
}

function interpolateBonusText(template: string, profile: GlobalProjectProfile): string {
  const topic = profile.personalTopic.trim() || 'ôn thi môn Kinh tế vi mô';
  const name = profile.studentName.trim() || '[Họ tên sinh viên]';
  const tool = profile.primaryTool.trim() || 'Gemini Free';
  return template
    .replace(/\{\{topic\}\}/g, topic)
    .replace(/\{\{studentName\}\}/g, name)
    .replace(/\{\{tool\}\}/g, tool);
}

export function BonusLabsView({
  profile,
  bonusState,
  onUpdateBonusState,
  onNavigate,
  onNotify,
}: BonusLabsViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const checkStats = countBonusChecks(bonusState);
  const doneLabs = countCompletedBonusLabs(bonusState);
  const percent = Math.round((checkStats.done / checkStats.total) * 100);
  const effectiveTopic = profile.personalTopic.trim() || 'ôn thi môn Kinh tế vi mô (mặc định)';

  const handleCopy = async (id: string, text: string, label: string) => {
    const ok = await copyTextToClipboard(text);
    setCopiedId(ok ? id : null);
    onNotify(ok ? `Đã sao chép ${label}` : 'Không thể sao chép tự động');
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleDownload = (fileName: string, content: string) => {
    downloadTextFile(fileName, content);
    onNotify(`Đã tải ${fileName}`);
  };

  const toggleCheck = (labId: BonusLabId, idx: number) => {
    onUpdateBonusState((prev) => {
      const nextChecks = [...prev.labs[labId].checks] as [boolean, boolean, boolean];
      nextChecks[idx] = !nextChecks[idx];
      return {
        ...prev,
        labs: {
          ...prev.labs,
          [labId]: { checks: nextChecks },
        },
      };
    });
  };

  const handleRecordModelQuizBest = (score: number) => {
    onUpdateBonusState((prev) =>
      score > prev.modelQuizBest ? { ...prev, modelQuizBest: score } : prev
    );
  };

  const handleAddFrictionNote = (issue: string, fix: string) => {
    onUpdateBonusState((prev) => ({
      ...prev,
      frictionNotes: [
        ...prev.frictionNotes,
        { id: `f-${Date.now()}-${prev.frictionNotes.length}`, issue, fix },
      ].slice(0, 10),
    }));
  };

  const handleDeleteFrictionNote = (id: string) => {
    onUpdateBonusState((prev) => ({
      ...prev,
      frictionNotes: prev.frictionNotes.filter((n) => n.id !== id),
    }));
  };

  const handleReset = () => {
    onUpdateBonusState(createEmptyBonusState());
    setConfirmReset(false);
    onNotify('Đã đặt lại tiến độ 4 bài tập phụ');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Quick-Jump Strip */}
      <div className="border-b border-[#DFDCD3] bg-[#F3F1EC]">
        <div className="mx-auto flex max-w-[1400px] items-center gap-2 overflow-x-auto px-4 py-2 no-scrollbar sm:px-6">
          <span className="shrink-0 font-mono text-[11px] font-bold text-[#5E626E]">
            BÀI TẬP PHỤ:
          </span>
          {BONUS_LABS.map((lab) => {
            const isDone = bonusState.labs[lab.id].checks.every(Boolean);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => scrollTo(`bonus-${lab.id}`)}
                className={`inline-flex shrink-0 items-center gap-1 border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                  isDone
                    ? 'border-[#0D766E] bg-[#ECFEFC] text-[#0D766E]'
                    : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                }`}
              >
                {lab.code}
                {isDone && <Check className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
      </div>

      <article className="mx-auto max-w-[1400px] space-y-12 px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero */}
        <section className="grid grid-cols-1 items-stretch gap-8 border-b-[1.5px] border-[#14151A] pb-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5E626E]">
                <span className="font-mono font-bold text-[#C8431B]">4 BÀI TẬP PHỤ MỞ RỘNG</span>
                <span aria-hidden="true">·</span>
                <span>Bổ trợ ngoài 13 bài chính</span>
                <span aria-hidden="true">·</span>
                <span>~68 phút thực hành</span>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14151A] sm:text-5xl">
                Bài tập phụ thực chiến cho sinh viên
              </h1>

              <p className="max-w-[66ch] text-base leading-relaxed text-[#3B3E47]">
                Bốn bài luyện kỹ năng sát thực tế còn thiếu giữa các bài chính: chọn đúng công cụ miễn phí theo việc, bắt bệnh & sửa prompt hỏng, bóc tin nhắn nhóm lộn xộn sang bảng/JSON, và đưa người ngoài dùng thử để viết Case Study 1 trang.
              </p>

              <p className="text-xs text-[#5E626E]">
                Chủ đề đang gắn tự động:{' '}
                <strong className="text-[#14151A]">{effectiveTopic}</strong>
              </p>
            </div>

            <div className="panel-editorial p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#5E626E]">TIẾN ĐỘ BÀI TẬP PHỤ</span>
                <span className="font-mono text-sm font-bold tabular-nums text-[#14151A]">
                  {checkStats.done} / {checkStats.total} mục ({percent}%) · {doneLabs} / 4 bài hoàn thành
                </span>
              </div>
              <div className="h-3 w-full border-[1.5px] border-[#14151A] bg-[#F3F1EC]">
                <div
                  className="h-full bg-[#C8431B] transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {BONUS_LABS.map((item) => {
              const count = bonusState.labs[item.id].checks.filter(Boolean).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(`bonus-${item.id}`)}
                  className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-4 text-left shadow-[3px_3px_0px_#14151A] transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
                    <span style={{ color: item.accent }}>{item.code}</span>
                    <span className="tabular-nums text-[#5E626E]">{count}/3</span>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-extrabold leading-snug text-[#14151A]">
                      {item.title}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-[#5E626E]">
                      LV {item.level} · {item.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4 Supplemental Exercises */}
        <section className="space-y-10">
          {BONUS_LABS.map((lab) => {
            const promptA = interpolatePrompt(lab.trackA.prompt, profile.personalTopic);
            const promptB = interpolatePrompt(lab.trackB.prompt, profile.personalTopic);
            const artifactText = interpolateBonusText(lab.artifactContent, profile);
            const artifactFileName = lab.artifactPath.split('/').pop() || 'note.md';
            const checks = bonusState.labs[lab.id].checks;
            const doneCount = checks.filter(Boolean).length;

            return (
              <div
                key={lab.id}
                id={`bonus-${lab.id}`}
                className="scroll-mt-24 space-y-5 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#14151A] sm:p-6"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DFDCD3] pb-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
                      <span style={{ color: lab.accent }}>{lab.code}</span>
                      <span className="text-[#9CA3AF]">·</span>
                      <span className="text-[#14151A]">LV {lab.level}</span>
                      <span className="text-[#9CA3AF]">·</span>
                      <span className="text-[#5E626E]">{lab.duration}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#14151A] sm:text-2xl">
                      {lab.title}
                    </h2>
                    <p className="font-mono text-xs" style={{ color: lab.accent }}>
                      {lab.englishSubtitle}
                    </p>
                    <p className="max-w-[78ch] text-sm leading-relaxed text-[#3B3E47]">
                      {renderInlineCode(lab.summary)}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-extrabold tabular-nums text-[#14151A]">
                    {doneCount} / 3
                  </span>
                </div>

                {/* Why it matters */}
                <div
                  className="border px-4 py-2.5 text-xs text-[#14151A]"
                  style={{ borderColor: lab.accent, backgroundColor: lab.softBg }}
                >
                  <strong className="font-mono" style={{ color: lab.accent }}>
                    VÌ SAO CẦN BÀI NÀY:{' '}
                  </strong>
                  {renderInlineCode(lab.whyItMatters)}
                </div>

                {/* Bespoke Interactive Widget per Bonus Lab */}
                <div className="border-[1.5px] border-[#DFDCD3] bg-halftone p-4 sm:p-5">
                  {lab.id === 'model-pick' && (
                    <ModelSelectorQuiz
                      bestScore={bonusState.modelQuizBest}
                      onRecordBest={handleRecordModelQuizBest}
                    />
                  )}
                  {lab.id === 'prompt-debug' && <PromptDebuggerLab />}
                  {lab.id === 'chat-to-schema' && <ChatToSchemaExtractor />}
                  {lab.id === 'stranger-test' && (
                    <FrictionLogBuilder
                      notes={bonusState.frictionNotes}
                      onAddNote={handleAddFrictionNote}
                      onDeleteNote={handleDeleteFrictionNote}
                      onNotify={onNotify}
                    />
                  )}
                </div>

                {/* Side-by-side A vs B */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="flex flex-col justify-between border-[1.5px] border-[#DFDCD3] bg-[#F3F1EC] p-4">
                    <div className="space-y-2.5">
                      <div className="font-mono text-xs font-bold text-[#5E626E]">
                        {lab.trackA.label}
                      </div>
                      <div className="border border-[#14151A] bg-[#14151A] p-3 text-white">
                        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
                          {promptA}
                        </pre>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-[#A91D3A]">– {renderInlineCode(lab.trackA.symptom)}</p>
                  </div>

                  <div className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-[#FAF9F6] p-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold" style={{ color: lab.accent }}>
                          {lab.trackB.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`${lab.id}-b`, promptB, `Prompt ${lab.code}`)}
                          className="inline-flex items-center gap-1 border border-[#14151A] bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#14151A] hover:bg-[#14151A] hover:text-white"
                        >
                          {copiedId === `${lab.id}-b` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          {copiedId === `${lab.id}-b` ? 'Đã copy' : 'Copy'}
                        </button>
                      </div>
                      <div className="border border-[#14151A] bg-[#14151A] p-3 text-white">
                        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
                          {promptB}
                        </pre>
                      </div>
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#0D766E]">+ {renderInlineCode(lab.trackB.result)}</p>
                  </div>
                </div>

                {/* Real Task */}
                <div className="grid grid-cols-1 gap-4 border-t border-dashed border-[#DFDCD3] pt-4 md:grid-cols-3">
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] font-bold text-[#5E626E]">ĐỀ BÀI TỰ LÀM</div>
                    <p className="text-xs leading-relaxed text-[#14151A]">
                      {renderInlineCode(lab.handsOnTask.scenario)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] font-bold text-[#5E626E]">GIỚI HẠN KHÓ</div>
                    <p className="text-xs leading-relaxed text-[#14151A]">
                      {renderInlineCode(lab.handsOnTask.constraint)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] font-bold text-[#0D766E]">TIÊU CHÍ ĐẠT</div>
                    <p className="text-xs font-medium leading-relaxed text-[#14151A]">
                      {renderInlineCode(lab.handsOnTask.passCriteria)}
                    </p>
                  </div>
                </div>

                {/* Checklist + Artifact */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#E5E1D8] pt-4 lg:grid-cols-12">
                  <ul className="space-y-2 lg:col-span-8">
                    {lab.checks.map((label, idx) => (
                      <li key={label}>
                        <label className="flex cursor-pointer items-start gap-2.5 border border-[#DFDCD3] bg-[#FAF9F6] px-3 py-2 text-xs hover:border-[#14151A]">
                          <input
                            type="checkbox"
                            checked={checks[idx]}
                            onChange={() => toggleCheck(lab.id, idx)}
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#14151A]"
                          />
                          <span
                            className={
                              checks[idx]
                                ? 'font-semibold text-[#14151A] line-through opacity-70'
                                : 'text-[#14151A]'
                            }
                          >
                            {renderInlineCode(label)}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col justify-between border border-[#DFDCD3] bg-[#F3F1EC] p-3.5 lg:col-span-4">
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#5E626E]">
                        TỆP MẪU LƯU TRỮ
                      </div>
                      <div className="mt-1 font-mono text-xs font-bold text-[#14151A]">
                        {lab.artifactPath}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(`${lab.id}-md`, artifactText, lab.artifactPath)}
                        className="inline-flex items-center gap-1 border border-[#14151A] bg-white px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#14151A] hover:bg-[#FAF9F6]"
                      >
                        {copiedId === `${lab.id}-md` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        Copy .md
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(artifactFileName, artifactText)}
                        className="inline-flex items-center gap-1 border border-[#14151A] bg-[#0D766E] px-2.5 py-1.5 font-mono text-[11px] font-bold text-white hover:opacity-90"
                      >
                        <Download className="h-3 w-3" />
                        Tải tệp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Bottom nav */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-[#14151A] pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-white px-4 py-2.5 text-sm font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              <ArrowLeft className="h-4 w-4" />
              Về Bản đồ nhiệm vụ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lab01')}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-[#1E40AF] px-4 py-2.5 text-sm font-bold text-white hover:opacity-90"
            >
              Vào Lab 01
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 border border-[#DFDCD3] bg-white px-3.5 py-2 text-xs font-semibold text-[#5E626E] hover:border-[#14151A] hover:text-[#14151A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại bài tập phụ
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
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
        </section>
      </article>
    </div>
  );
}
