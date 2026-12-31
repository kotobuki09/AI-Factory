import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { renderInlineCode } from './InlineText';
import { CodeBlock } from './CodeBlock';
import { StudyNoticeBanner } from './StudyNoticeBanner';
import { copyTextToClipboard, downloadTextFile } from '../utils/clipboard';
import {
  MIDTERM_BENCHMARK_TEMPLATE,
  MIDTERM_BRIEF_MARKDOWN,
  MIDTERM_BUILD_LOG_TEMPLATE,
  MIDTERM_DELIVERABLES,
  MIDTERM_DEMO_SCRIPT,
  MIDTERM_DOMAINS,
  MIDTERM_FOLDER_TREE,
  MIDTERM_META,
  MIDTERM_OWNERSHIP_PROOFS,
  MIDTERM_RED_FLAGS,
  MIDTERM_REQUIREMENTS,
  MIDTERM_RUBRIC,
  MIDTERM_SUBMISSION_README_TEMPLATE,
  MIDTERM_VALUE_DIMENSIONS,
  MIDTERM_VIVA_QUESTIONS,
} from '../data/midterm';
import {
  MIDTERM_READINESS_ITEMS,
  calculateMidtermValueMetrics,
  calculateRubricScore,
  countMidtermChecklist,
  generateStudentMidtermSummary,
  tierMultiplier,
  type MidtermProgressState,
  type RubricTier,
} from '../utils/midterm';
import type { GlobalProjectProfile } from '../types/curriculum';

interface MidtermProjectViewProps {
  profile: GlobalProjectProfile;
  state: MidtermProgressState;
  onUpdateState: (updater: (prev: MidtermProgressState) => MidtermProgressState) => void;
  onOpenLab: (labId: string) => void;
  onOpenBlueprints: () => void;
  onBackToMap: () => void;
  onNotify: (msg: string) => void;
}

const SECTION_LINKS = [
  { id: 'mt-brief', label: '01 Đề bài' },
  { id: 'mt-value', label: '02 Chứng minh giá trị' },
  { id: 'mt-ownership', label: '03 Chứng minh tự làm' },
  { id: 'mt-deliverables', label: '04 Gói nộp & Demo 4p' },
  { id: 'mt-rubric', label: '05 Rubric 100đ' },
  { id: 'mt-viva', label: '06 Vấn đáp & Sẵn sàng' },
];

export function MidtermProjectView({
  profile,
  state,
  onUpdateState,
  onOpenLab,
  onOpenBlueprints,
  onBackToMap,
  onNotify,
}: MidtermProjectViewProps) {
  const [secondsLeft, setSecondsLeft] = useState(240);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const effectiveBaseline = state.baselineMinutes || profile.baselineTimeMinutes;
  const effectiveTitle = state.projectTitle || profile.personalTopic;
  const valueMetrics = calculateMidtermValueMetrics(
    effectiveBaseline,
    state.agentMinutes,
    state.passesOutOf5,
    state.weeklyRuns
  );
  const rubricSummary = calculateRubricScore(state.rubricScores, MIDTERM_RUBRIC);
  const readiness = countMidtermChecklist(state);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyBrief = async () => {
    const ok = await copyTextToClipboard(MIDTERM_BRIEF_MARKDOWN);
    onNotify(ok ? 'Đã sao chép đề bài giữa kỳ (Markdown)' : 'Không thể sao chép tự động');
  };

  const handleCopySummary = async () => {
    const md = generateStudentMidtermSummary(state, profile, MIDTERM_RUBRIC);
    const ok = await copyTextToClipboard(md);
    onNotify(ok ? 'Đã sao chép phiếu tổng kết & điểm chấm' : 'Không thể sao chép tự động');
  };

  const setRubricTier = (criterionId: string, tier: RubricTier) => {
    onUpdateState((prev) => ({
      ...prev,
      rubricScores: {
        ...prev.rubricScores,
        [criterionId]: prev.rubricScores[criterionId] === tier ? 'none' : tier,
      },
    }));
  };

  const toggleChecklist = (index: number) => {
    onUpdateState((prev) => {
      const next = [...prev.checklist] as MidtermProgressState['checklist'];
      next[index] = !next[index];
      return { ...prev, checklist: next };
    });
  };

  return (
    <div className="mx-auto max-w-[1400px] space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero & Instructor Distribution Bar */}
      <section className="space-y-6 border-b-[1.5px] border-[#14151A] pb-8">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#5E626E] transition-colors hover:text-[#14151A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Bản đồ nhiệm vụ
        </button>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
              <span className="border-[1.5px] border-[#14151A] bg-[#A91D3A] px-2 py-0.5 text-white">
                {MIDTERM_META.code}
              </span>
              <span className="text-[#5E626E]">HỌC TẬP · CÔNG VIỆC · ĐỜI SỐNG</span>
              <span className="text-[#9CA3AF]">·</span>
              <span className="tabular-nums text-[#14151A]">{MIDTERM_META.totalPoints} ĐIỂM</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14151A] sm:text-5xl">
              {MIDTERM_META.title}
            </h1>

            <p className="max-w-[68ch] text-base leading-relaxed text-[#3B3E47]">
              {MIDTERM_META.subtitle}
            </p>

            <div className="border-l-[4px] border-[#A91D3A] bg-[#FFF1F3] p-4 text-sm font-medium leading-relaxed text-[#14151A]">
              <span className="font-mono text-xs font-extrabold text-[#A91D3A]">
                CÂU HỎI CỐT LÕI:{' '}
              </span>
              {MIDTERM_META.coreQuestion}
            </div>
          </div>

          {/* Instructor & Student Quick Pack */}
          <div className="space-y-3 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#A91D3A] lg:col-span-4">
            <div className="font-mono text-xs font-extrabold text-[#A91D3A]">
              GÓI DÙNG NGAY CHO LỚP HỌC
            </div>
            <dl className="space-y-2 border-y border-[#ECE9E1] py-3 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#5E626E]">Hình thức</dt>
                <dd className="text-right font-bold text-[#14151A]">Cá nhân / Nhóm 2</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5E626E]">Thời lượng</dt>
                <dd className="text-right font-bold text-[#14151A]">2–3 tuần · Demo 4p</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5E626E]">Đánh giá</dt>
                <dd className="text-right font-mono font-bold tabular-nums text-[#14151A]">
                  Rubric 100đ + Vấn đáp
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5E626E]">Tự rà soát</dt>
                <dd className="text-right font-mono font-bold tabular-nums text-[#0D766E]">
                  {readiness.done} / {readiness.total} mục
                </dd>
              </div>
            </dl>
            <div className="space-y-2 no-print">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-[#14151A] bg-[#A91D3A] px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                <Copy className="h-3.5 w-3.5" />
                Sao chép đề bài gửi lớp
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile('DE_BAI_GIUA_KY.md', MIDTERM_BRIEF_MARKDOWN);
                    onNotify('Đã tải DE_BAI_GIUA_KY.md');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-2.5 py-2 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Đề bài .md
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile('README_SUBMISSION.md', MIDTERM_SUBMISSION_README_TEMPLATE);
                    onNotify('Đã tải README_SUBMISSION.md');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-2.5 py-2 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Gợi ý .md
                </button>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex w-full items-center justify-center gap-1.5 border-[1.5px] border-[#DFDCD3] bg-white px-3 py-2 text-xs font-bold text-[#3B3E47] hover:border-[#14151A] hover:text-[#14151A]"
              >
                <Printer className="h-3.5 w-3.5" />
                In / Lưu PDF đề bài
              </button>
            </div>
          </div>
        </div>

        {/* Section Jump Strip */}
        <nav
          aria-label="Mục lục đề bài giữa kỳ"
          className="flex flex-wrap items-center gap-2 pt-2 no-print"
        >
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="border-[1.5px] border-[#DFDCD3] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#3B3E47] whitespace-nowrap transition-colors hover:border-[#14151A] hover:text-[#14151A]"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </section>

      <StudyNoticeBanner variant="full" accent="#A91D3A" />

      {/* Section 01: Brief & 3 Real-Life Domains */}
      <section id="mt-brief" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-bold text-[#A91D3A]">01 · ĐỀ BÀI & PHẠM VI</div>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14151A] sm:text-3xl">
              Chọn 1 bài toán thật trong 3 hướng đời sống
            </h2>
            <p className="mt-1 max-w-[68ch] text-sm text-[#3B3E47]">
              Bấm chọn hướng gần bạn nhất để lưu vào phiếu tự kiểm. Nếu chưa có ý tưởng, mở Xưởng Thiết kế để lấy ngay bản vẽ mẫu theo chuyên ngành.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenBlueprints}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-3.5 py-2 text-xs font-bold text-[#14151A] whitespace-nowrap hover:bg-[#F3F1EC]"
          >
            Xem 6 bản vẽ gợi ý theo ngành
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {MIDTERM_DOMAINS.map((domain) => {
            const active = state.domain === domain.id;
            return (
              <div
                key={domain.id}
                className="flex h-full flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-5"
                style={{ boxShadow: active ? `4px 4px 0px ${domain.accent}` : undefined }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-[#ECE9E1] pb-2.5">
                    <h3 className="text-lg font-extrabold" style={{ color: domain.accent }}>
                      {domain.label}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onUpdateState((prev) => ({ ...prev, domain: domain.id }))}
                      className={`border px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#14151A] text-white'
                          : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#3B3E47] hover:border-[#14151A]'
                      }`}
                      style={{ backgroundColor: active ? domain.accent : undefined }}
                    >
                      {active ? 'Đã chọn' : 'Chọn hướng này'}
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-[#5E626E]">{domain.tagline}</p>

                  <ul className="space-y-1.5 text-sm text-[#14151A]">
                    {domain.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <span
                          className="mt-2 inline-block h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: domain.accent }}
                          aria-hidden="true"
                        />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-2 border-t border-dashed border-[#DFDCD3] pt-3 text-xs">
                  <div style={{ backgroundColor: domain.softBg }} className="p-2.5 text-[#14151A]">
                    <span className="font-bold" style={{ color: domain.accent }}>
                      Thước đo phù hợp:{' '}
                    </span>
                    {domain.goodKpi}
                  </div>
                  <div className="border-l-2 border-[#A91D3A] pl-2.5 text-[#5E626E]">
                    <span className="font-bold text-[#A91D3A]">Không tính đạt: </span>
                    {domain.invalidExample}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5 Mandatory Requirements */}
        <div className="space-y-3 pt-2">
          <h3 className="text-lg font-extrabold text-[#14151A]">
            5 yêu cầu bắt buộc để được tính là một dự án AI Agent
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {MIDTERM_REQUIREMENTS.map((req) => (
              <div
                key={req.code}
                className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-4"
              >
                <div className="space-y-2">
                  <span className="inline-block bg-[#14151A] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                    {req.code}
                  </span>
                  <h4 className="text-sm font-extrabold leading-snug text-[#14151A]">
                    {req.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#3B3E47]">
                    {renderInlineCode(req.summary)}
                  </p>
                </div>

                <div className="mt-3 space-y-2 border-t border-[#ECE9E1] pt-2.5 text-[11px]">
                  <p className="text-[#0D766E]">
                    <span className="font-bold">Bằng chứng: </span>
                    {renderInlineCode(req.evidenceRequired)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {req.linkedLabs.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onOpenLab(id)}
                        className="border border-[#DFDCD3] bg-[#FAF9F6] px-1.5 py-0.5 font-mono font-bold text-[#14151A] hover:border-[#14151A]"
                      >
                        {id.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: How to Prove Real VALUE */}
      <section id="mt-value" className="scroll-mt-24 space-y-6">
        <div>
          <div className="font-mono text-xs font-bold text-[#0D766E]">
            02 · CHỨNG MINH GIÁ TRỊ THẬT
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            Nói bằng số liệu Trước vs. Sau — không nói cảm tính
          </h2>
          <p className="mt-1 max-w-[70ch] text-sm text-[#3B3E47]">
            Một con Agent có giá trị khi nó giúp tiết kiệm thời gian thật (đã tính cả lúc kiểm tay), giảm sai sót kiểm chứng được và dùng lại được ngay ở lượt chạy đầu.
          </p>
        </div>

        {/* Comparison Table: Bad Claim vs. Good Proof */}
        <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-xs">
                <th className="w-[20%] p-3.5">Chiều giá trị</th>
                <th className="w-[28%] p-3.5 text-[#A91D3A]">Cách nói cảm tính (Không đạt)</th>
                <th className="w-[30%] p-3.5 text-[#0D766E]">Bằng chứng thuyết phục (Đạt / Xuất sắc)</th>
                <th className="w-[22%] p-3.5 text-[#3B3E47]">Cách đo trực tiếp</th>
              </tr>
            </thead>
            <tbody>
              {MIDTERM_VALUE_DIMENSIONS.map((row) => (
                <tr key={row.title} className="border-b border-[#E5E1D8] last:border-b-0">
                  <td className="p-3.5 font-bold text-[#14151A]">{row.title}</td>
                  <td className="p-3.5 text-[#5E626E]">{row.badClaim}</td>
                  <td className="p-3.5 font-medium text-[#14151A]">{row.goodProof}</td>
                  <td className="p-3.5 text-xs text-[#3B3E47]">{row.howToMeasure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactive Value Proof Calculator */}
        <div className="grid grid-cols-1 gap-6 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#0D766E] lg:grid-cols-12 sm:p-6">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <div className="font-mono text-xs font-bold text-[#0D766E]">
                MÁY TÍNH BẰNG CHỨNG GIÁ TRỊ (TỰ ĐỘNG LƯU)
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-[#14151A]">
                Kiểm nhanh xem Agent của bạn có tạo ra lợi ích thật không
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block space-y-1 sm:col-span-2">
                <span className="text-xs font-bold text-[#3B3E47]">Tên dự án của bạn</span>
                <input
                  type="text"
                  value={state.projectTitle}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, projectTitle: e.target.value }))
                  }
                  placeholder={profile.personalTopic || 'Ví dụ: Trợ lý tổng hợp báo cáo nhóm'}
                  className="w-full border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2 text-sm text-[#14151A]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#3B3E47]">
                  Tự làm thủ công (phút/lần)
                </span>
                <input
                  type="number"
                  min={0}
                  value={state.baselineMinutes}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, baselineMinutes: e.target.value }))
                  }
                  placeholder={profile.baselineTimeMinutes || '45'}
                  className="w-full border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#14151A]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#3B3E47]">
                  Dùng Agent + kiểm tay (phút/lần)
                </span>
                <input
                  type="number"
                  min={0}
                  value={state.agentMinutes}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, agentMinutes: e.target.value }))
                  }
                  placeholder="15"
                  className="w-full border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#14151A]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#3B3E47]">
                  Số ca dùng ngay đạt chuẩn (trên 5 ca)
                </span>
                <input
                  type="number"
                  min={0}
                  max={5}
                  value={state.passesOutOf5}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, passesOutOf5: e.target.value }))
                  }
                  className="w-full border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#14151A]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#3B3E47]">Tần suất dùng (lần/tuần)</span>
                <input
                  type="number"
                  min={0}
                  value={state.weeklyRuns}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, weeklyRuns: e.target.value }))
                  }
                  className="w-full border-[1.5px] border-[#14151A] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#14151A]"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-[1.5px] border-[#14151A] bg-[#FAF9F6] p-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-[#DFDCD3] bg-white p-3">
                <div className="font-mono text-[11px] text-[#5E626E]">GIẢM THỜI GIAN</div>
                <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[#0D766E]">
                  {valueMetrics.valid ? `${valueMetrics.savedPercent}%` : '—'}
                </div>
                <div className="font-mono text-[11px] text-[#5E626E]">
                  {valueMetrics.valid ? `${valueMetrics.savedPerRun} phút/lần` : 'Chờ số liệu'}
                </div>
              </div>
              <div className="border border-[#DFDCD3] bg-white p-3">
                <div className="font-mono text-[11px] text-[#5E626E]">DƯ / HỌC KỲ (15T)</div>
                <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[#1E40AF]">
                  {valueMetrics.valid ? `${valueMetrics.semesterHoursSaved}h` : '—'}
                </div>
                <div className="font-mono text-[11px] text-[#5E626E]">
                  Đạt ngay: {valueMetrics.valid ? `${valueMetrics.passRatePercent}%` : '—'}
                </div>
              </div>
            </div>

            <p className="border-l-[3px] border-[#0D766E] bg-white p-3 text-xs leading-relaxed text-[#14151A]">
              {valueMetrics.verdict}
            </p>

            {valueMetrics.valid && (
              <div className="bg-[#14151A] p-3 font-mono text-[11px] leading-relaxed text-[#FAF9F6]">
                {`"${effectiveTitle || 'Agent của em'} giảm thời gian xử lý từ ${effectiveBaseline} phút xuống ${state.agentMinutes} phút/lần (-${valueMetrics.savedPercent}%), đạt ${state.passesOutOf5}/5 ca ngay lượt đầu, ước tính tiết kiệm ${valueMetrics.semesterHoursSaved} giờ mỗi học kỳ 15 tuần."`}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 03: Ownership Proof (Anti-Fake) */}
      <section id="mt-ownership" className="scroll-mt-24 space-y-6">
        <div>
          <div className="font-mono text-xs font-bold text-[#1E40AF]">
            03 · CHỨNG MINH BẠN LÀM TRỰC TIẾP
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            Năm bằng chứng phân biệt người tự xây với bài làm đối phó
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {MIDTERM_OWNERSHIP_PROOFS.map((proof) => (
            <div
              key={proof.number}
              className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-4"
            >
              <div className="space-y-2">
                <div className="font-mono text-2xl font-extrabold tabular-nums text-[#1E40AF]">
                  {proof.number}
                </div>
                <h3 className="text-sm font-extrabold leading-snug text-[#14151A]">
                  {proof.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#3B3E47]">
                  {renderInlineCode(proof.whatToShow)}
                </p>
              </div>
              <p className="mt-3 border-t border-dashed border-[#DFDCD3] pt-2.5 text-[11px] font-medium text-[#5E626E]">
                <span className="font-bold text-[#14151A]">Vì sao cần: </span>
                {proof.whyItMatters}
              </p>
            </div>
          ))}
        </div>

        <div className="border-[1.5px] border-[#14151A] border-l-[5px] border-l-[#A91D3A] bg-[#FFF1F3] p-5">
          <div className="flex items-center gap-2 font-mono text-xs font-extrabold text-[#A91D3A]">
            <ShieldAlert className="h-4 w-4" />
            LỖI BỊ TRỪ NẶNG HOẶC KHÔNG TÍNH ĐẠT (RED FLAGS)
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-[#14151A] md:grid-cols-2">
            {MIDTERM_RED_FLAGS.map((flag) => (
              <li key={flag} className="flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-[#A91D3A]" />
                <span>{renderInlineCode(flag)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 04: How to Present & Live Demo 4 Minutes */}
      <section id="mt-deliverables" className="scroll-mt-24 space-y-6">
        <div>
          <div className="font-mono text-xs font-bold text-[#C8431B]">
            04 · CÁCH THỂ HIỆN & CẤU TRÚC THAM KHẢO
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            Gợi ý cấu trúc thư mục & Kịch bản Live Demo 4 phút
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <CodeBlock
              code={MIDTERM_FOLDER_TREE}
              label="personal-ai-agent/"
              language="TREE"
              variant="accent"
              accent="#A91D3A"
              accentEnd="#E11D48"
              showLineNumbers
              notifyLabel="cấu trúc thư mục nộp bài"
              onNotify={onNotify}
            />

            {/* Turnkey Starter Templates Pack */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 no-print">
              <button
                type="button"
                onClick={() => {
                  downloadTextFile('BUILD_LOG.md', MIDTERM_BUILD_LOG_TEMPLATE);
                  onNotify('Đã tải mẫu BUILD_LOG.md');
                }}
                className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-3 py-2 font-mono text-[11px] font-bold text-[#14151A] hover:bg-[#F3F1EC]"
              >
                <Download className="h-3.5 w-3.5" />
                Tải mẫu BUILD_LOG.md
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile('BENCHMARK_5CASES.md', MIDTERM_BENCHMARK_TEMPLATE);
                  onNotify('Đã tải mẫu BENCHMARK_5CASES.md');
                }}
                className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-3 py-2 font-mono text-[11px] font-bold text-[#14151A] hover:bg-[#F3F1EC]"
              >
                <Download className="h-3.5 w-3.5" />
                Tải mẫu BENCHMARK.md
              </button>
            </div>

            {/* Rehearsal Timer */}
            <div className="flex items-center justify-between gap-3 border-[1.5px] border-[#14151A] bg-white p-4 no-print">
              <div>
                <div className="font-mono text-[11px] font-bold text-[#5E626E]">
                  ĐỒNG HỒ TẬP / CANH GIỜ DEMO (4 PHÚT)
                </div>
                <div
                  className="font-mono text-3xl font-extrabold tabular-nums"
                  style={{ color: secondsLeft <= 30 ? '#A91D3A' : '#14151A' }}
                >
                  {mins}:{secs}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#14151A] px-3 py-2 text-xs font-bold text-white hover:bg-[#A91D3A] hover:border-[#A91D3A]"
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {timerRunning ? 'Tạm dừng' : 'Bắt đầu'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(240);
                  }}
                  aria-label="Đặt lại đồng hồ"
                  className="border-[1.5px] border-[#14151A] bg-[#FAF9F6] p-2 text-[#14151A] hover:bg-[#F3F1EC]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white lg:col-span-7">
            <table className="w-full min-w-[540px] border-collapse text-xs">
              <thead>
                <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono">
                  <th className="p-3.5">Thành phần</th>
                  <th className="p-3.5">Nội dung chính</th>
                  <th className="p-3.5">Kiểm đạt nhanh</th>
                </tr>
              </thead>
              <tbody>
                {MIDTERM_DELIVERABLES.map((item) => (
                  <tr key={item.file} className="border-b border-[#E5E1D8] last:border-b-0">
                    <td className="p-3.5 font-mono font-bold text-[#14151A]">{item.file}</td>
                    <td className="p-3.5 text-[#3B3E47]">{renderInlineCode(item.purpose)}</td>
                    <td className="p-3.5 font-semibold text-[#0D766E]">
                      {renderInlineCode(item.passCheck)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4-Minute Live Demo Timeline */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {MIDTERM_DEMO_SCRIPT.map((slot) => (
            <div
              key={slot.timeRange}
              className="border-[1.5px] border-[#14151A] bg-white p-4"
            >
              <div className="font-mono text-xs font-extrabold tabular-nums text-[#C8431B]">
                {slot.timeRange}
              </div>
              <h3 className="mt-1 text-sm font-extrabold text-[#14151A]">{slot.phase}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3B3E47]">{slot.action}</p>
              <p className="mt-2 border-t border-dashed border-[#DFDCD3] pt-2 text-[11px] text-[#5E626E]">
                {slot.focus}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 05: Interactive 100-Point Rubric */}
      <section id="mt-rubric" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#14151A] pb-4">
          <div>
            <div className="font-mono text-xs font-bold text-[#A91D3A]">
              05 · RUBRIC CHẤM ĐIỂM TƯƠNG TÁC (100 ĐIỂM)
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14151A] sm:text-3xl">
              Phiếu tự chấm & chấm trực tiếp tại buổi bảo vệ
            </h2>
            <p className="mt-1 text-sm text-[#3B3E47]">
              Bấm chọn mức ở từng tiêu chí để cộng điểm tự động (Chưa đạt 30% · Đạt 70% · Xuất sắc 100%). Có thể sao chép toàn bộ phiếu điểm gửi qua LMS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="border-[1.5px] border-[#14151A] bg-white px-4 py-2 shadow-[3px_3px_0px_#A91D3A]">
              <div className="font-mono text-[10px] font-bold text-[#5E626E]">TỔNG ĐIỂM</div>
              <div className="font-mono text-xl font-extrabold tabular-nums text-[#14151A]">
                {rubricSummary.earned} / {rubricSummary.max}{' '}
                <span className="text-xs font-bold text-[#A91D3A]">({rubricSummary.band})</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#14151A] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#1E40AF] hover:border-[#1E40AF]"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy phiếu điểm
            </button>
            <button
              type="button"
              onClick={() => onUpdateState((prev) => ({ ...prev, rubricScores: {} }))}
              className="border-[1.5px] border-[#14151A] bg-white px-3 py-2.5 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              Xóa điểm
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {MIDTERM_RUBRIC.map((criterion) => {
            const currentTier = state.rubricScores[criterion.id] ?? 'none';
            const currentPts =
              Math.round(criterion.maxPoints * tierMultiplier(currentTier) * 10) / 10;

            const tiers: {
              id: Exclude<RubricTier, 'none'>;
              label: string;
              pts: number;
              desc: string;
              accent: string;
              bg: string;
            }[] = [
              {
                id: 'below',
                label: 'Chưa đạt',
                pts: Math.round(criterion.maxPoints * 0.3 * 10) / 10,
                desc: criterion.belowDesc,
                accent: '#A91D3A',
                bg: '#FFF1F3',
              },
              {
                id: 'pass',
                label: 'Đạt chuẩn',
                pts: Math.round(criterion.maxPoints * 0.7 * 10) / 10,
                desc: criterion.passDesc,
                accent: '#1E40AF',
                bg: '#EFF6FF',
              },
              {
                id: 'excellent',
                label: 'Xuất sắc',
                pts: criterion.maxPoints,
                desc: criterion.excellentDesc,
                accent: '#0D766E',
                bg: '#ECFEFC',
              },
            ];

            return (
              <div
                key={criterion.id}
                className="border-[1.5px] border-[#14151A] bg-white p-4 sm:p-5"
              >
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ECE9E1] pb-2.5">
                  <div>
                    <h3 className="text-base font-extrabold text-[#14151A]">{criterion.title}</h3>
                    <p className="mt-0.5 text-xs text-[#5E626E]">
                      Cách kiểm tra: {renderInlineCode(criterion.inspectorNote)}
                    </p>
                  </div>
                  <div className="font-mono text-sm font-extrabold tabular-nums text-[#14151A]">
                    {currentPts} / {criterion.maxPoints} đ{' '}
                    <span className="text-xs font-medium text-[#5E626E]">
                      ({criterion.weightLabel})
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                  {tiers.map((tier) => {
                    const selected = currentTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setRubricTier(criterion.id, tier.id)}
                        className="flex flex-col justify-between border-[1.5px] p-3 text-left transition-colors"
                        style={{
                          borderColor: selected ? tier.accent : '#DFDCD3',
                          backgroundColor: selected ? tier.bg : '#FAF9F6',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-xs font-extrabold"
                            style={{ color: selected ? tier.accent : '#14151A' }}
                          >
                            {tier.label}
                          </span>
                          <span className="font-mono text-xs font-bold tabular-nums text-[#5E626E]">
                            {tier.pts} đ
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#3B3E47]">
                          {renderInlineCode(tier.desc)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 06: Viva Questions & Final Submission Checklist */}
      <section id="mt-viva" className="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <div className="font-mono text-xs font-bold text-[#14151A]">
              06A · CÂU HỎI VẤN ĐÁP (2 PHÚT)
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14151A]">
              Sáu câu kiểm chứng nhanh khi bảo vệ
            </h2>
          </div>

          <div className="space-y-3">
            {MIDTERM_VIVA_QUESTIONS.map((q) => (
              <div key={q.code} className="border-[1.5px] border-[#14151A] bg-white p-4">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 bg-[#14151A] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                    {q.code}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-extrabold leading-snug text-[#14151A]">
                      {q.question}
                    </h3>
                    <p className="text-xs text-[#5E626E]">
                      <span className="font-bold text-[#14151A]">Kiểm tra: </span>
                      {q.checksFor}
                    </p>
                    <p className="text-xs text-[#0D766E]">
                      <span className="font-bold">Dấu hiệu đạt: </span>
                      {renderInlineCode(q.goodSignal)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div>
            <div className="font-mono text-xs font-bold text-[#0D766E]">
              06B · DANH SÁCH TỰ RÀ SOÁT CÁ NHÂN
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-[#14151A]">
              Tự soát trước khi làm báo cáo ({readiness.done} / {readiness.total})
            </h2>
          </div>

          <div className="space-y-2.5 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#14151A]">
            <div className="mb-3 h-2.5 w-full border border-[#14151A] bg-[#F3F1EC]">
              <div
                className="h-full bg-[#0D766E] transition-all duration-200"
                style={{ width: `${(readiness.done / readiness.total) * 100}%` }}
              />
            </div>

            {MIDTERM_READINESS_ITEMS.map((item, idx) => {
              const checked = state.checklist[idx];
              return (
                <button
                  key={item}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleChecklist(idx)}
                  className={`flex w-full items-start gap-3 border p-3 text-left text-xs leading-relaxed transition-colors ${
                    checked
                      ? 'border-[#0D766E] bg-[#ECFEFC] text-[#14151A]'
                      : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#3B3E47] hover:border-[#14151A]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-[1.5px] ${
                      checked
                        ? 'border-[#0D766E] bg-[#0D766E] text-white'
                        : 'border-[#14151A] bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span className={checked ? 'font-semibold' : ''}>{renderInlineCode(item)}</span>
                </button>
              );
            })}

            <div className="space-y-2 pt-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-[#14151A] bg-[#14151A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0D766E] hover:border-[#0D766E]"
              >
                <Copy className="h-3.5 w-3.5" />
                Sao chép ghi chú tự rà soát
              </button>
              <p className="text-[11px] leading-relaxed text-[#5E626E]">
                Chỉ để bạn tự kiểm cá nhân. File báo cáo chính thức bạn tự trình bày và nộp như bài tập trên lớp, không tạo từ website này.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
