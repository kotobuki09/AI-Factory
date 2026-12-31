import { useState } from 'react';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import { renderInlineCode } from './InlineText';
import { AgentArchitectureMap } from './AgentArchitectureMap';
import { StudyNoticeBanner } from './StudyNoticeBanner';
import { FREE_TOOLS, STARTER_TOPICS } from '../data/curriculum';
import { HERO_ART_SRC, PHASES } from '../data/phases';
import { BOSS_STATUS_META } from '../data/artifacts';
import { MIDTERM_RUBRIC } from '../data/midterm';
import {
  calculateOverallProgress,
  countConqueredBosses,
  countLabChecks,
  getLabStatus,
} from '../utils/storage';
import {
  countBonusChecks,
  countCompletedBonusLabs,
  type BonusProgressState,
} from '../utils/bonus';
import {
  calculateRubricScore,
  countMidtermChecklist,
  type MidtermProgressState,
} from '../utils/midterm';
import type {
  GlobalProjectProfile,
  LabDefinition,
  LabProgressState,
  PhaseId,
} from '../types/curriculum';

interface MissionMapViewProps {
  labs: LabDefinition[];
  labsState: Record<string, LabProgressState>;
  bonusState: BonusProgressState;
  midtermState: MidtermProgressState;
  profile: GlobalProjectProfile;
  onUpdateProfile: (next: GlobalProjectProfile) => void;
  onOpenLab: (labId: string) => void;
  onOpenPlan: () => void;
  onOpenPractice: () => void;
  onOpenBlueprints: () => void;
  onOpenMidterm: () => void;
}

const LEVEL_SEGMENTS = [1, 2, 3, 4, 5] as const;

export function MissionMapView({
  labs,
  labsState,
  bonusState,
  midtermState,
  profile,
  onUpdateProfile,
  onOpenLab,
  onOpenPlan,
  onOpenPractice,
  onOpenBlueprints,
  onOpenMidterm,
}: MissionMapViewProps) {
  const [phaseFilter, setPhaseFilter] = useState<'all' | PhaseId>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | '1-2' | '3' | '4-5'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'not_started' | 'in_progress' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const labIds = labs.map((l) => l.id);
  const overall = calculateOverallProgress(labIds, labsState);
  const bossConquered = countConqueredBosses(labIds, labsState);
  const bonusChecks = countBonusChecks(bonusState);
  const bonusDoneLabs = countCompletedBonusLabs(bonusState);
  const midtermScore = calculateRubricScore(midtermState.rubricScores, MIDTERM_RUBRIC);
  const midtermReady = countMidtermChecklist(midtermState);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const nextUnfinishedLab = labs.find((l) => countLabChecks(labsState[l.id]) < 5) ?? labs[0];
  const visiblePhases = phaseFilter === 'all' ? PHASES : PHASES.filter((p) => p.id === phaseFilter);

  return (
    <div className="mx-auto max-w-[1400px] space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero Section with Risograph Editorial Illustration */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5E626E]">
              <span className="font-mono font-bold text-[#1E40AF]">13 BÀI THỰC HÀNH</span>
              <span aria-hidden="true">·</span>
              <span>LV 1 → LV 5 tăng dần</span>
              <span aria-hidden="true">·</span>
              <span>Công cụ miễn phí + Antigravity</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#14151A] sm:text-5xl">
              Dựng Personal AI Agent của riêng bạn qua 13 thử thách thật
            </h1>

            <p className="max-w-[62ch] text-base leading-relaxed text-[#3B3E47]">
              Không học thuộc câu lệnh mẫu rập khuôn. Mỗi bài là một màn nâng cấp rõ ràng từ câu hỏi 1 dòng đến dữ liệu mâu thuẫn, bẫy Prompt Injection ngụy trang, kiểm thử hồi quy và bàn giao cho người lạ chạy thử trong 3 phút.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLab(nextUnfinishedLab.id)}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-[#1E40AF] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0px_#14151A] transition-transform hover:-translate-y-0.5"
            >
              {overall.completedChecks === 0 ? 'Bắt đầu Lab 01' : `Tiếp tục ${nextUnfinishedLab.id.toUpperCase()}`}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenPlan}
              className="border-[1.5px] border-[#14151A] bg-white px-5 py-3 text-sm font-bold text-[#14151A] transition-colors hover:bg-[#F3F1EC]"
            >
              Xem lộ trình 13 tuần
            </button>
          </div>

          {/* 4-Metric Semester Progress Dashboard */}
          <div className="panel-editorial space-y-3 p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#5E626E]">13 BÀI LAB</div>
                <div className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-[#1E40AF]">
                  {overall.completedChecks}/{overall.totalChecks}
                </div>
                <div className="text-[11px] text-[#5E626E]">{overall.completedLabs}/13 hoàn thành</div>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold text-[#5E626E]">THỬ THÁCH</div>
                <div className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-[#0D766E]">
                  {bossConquered}/13
                </div>
                <div className="text-[11px] text-[#5E626E]">đã đạt chuẩn</div>
              </div>
              <button
                type="button"
                onClick={onOpenPractice}
                className="text-left hover:underline"
              >
                <div className="font-mono text-[10px] font-bold text-[#5E626E]">BÀI TẬP PHỤ</div>
                <div className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-[#C8431B]">
                  {bonusChecks.done}/{bonusChecks.total}
                </div>
                <div className="text-[11px] text-[#5E626E]">{bonusDoneLabs}/4 bài xong</div>
              </button>
              <button
                type="button"
                onClick={onOpenMidterm}
                className="text-left hover:underline"
              >
                <div className="font-mono text-[10px] font-bold text-[#5E626E]">GIỮA KỲ</div>
                <div className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-[#A91D3A]">
                  {midtermScore.earned}/100
                </div>
                <div className="text-[11px] text-[#5E626E]">sẵn sàng {midtermReady.done}/{midtermReady.total}</div>
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2 pt-1">
              {PHASES.map((p) => {
                const phaseDone = p.labIds.reduce((sum, id) => sum + countLabChecks(labsState[id]), 0);
                const phaseTotal = p.labIds.length * 5;
                const phasePct = phaseTotal > 0 ? Math.round((phaseDone / phaseTotal) * 100) : 0;
                return (
                  <div key={p.id} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[9px] font-bold">
                      <span style={{ color: p.accent }}>{p.shortLabel}</span>
                      <span className="tabular-nums text-[#5E626E]">{phaseDone}/{phaseTotal}</span>
                    </div>
                    <div className="h-2 w-full border border-[#14151A] bg-[#F3F1EC]">
                      <div
                        className="phase-rail-animated h-full transition-all duration-300"
                        style={{
                          width: `${phasePct}%`,
                          backgroundImage: p.gradient,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 lg:col-span-6">
          <div className="overflow-hidden border-[1.5px] border-[#14151A] bg-[#F3F1EC] shadow-[4px_4px_0px_#14151A]">
            {!heroImgFailed ? (
              <img
                src={HERO_ART_SRC}
                alt="Minh họa risograph bàn làm việc thiết kế Personal AI Agent của Xưởng Agent"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#F3F1EC] font-mono text-sm font-bold text-[#5E626E]">
                XƯỞNG AGENT · BẢN ĐỒ 13 THỬ THÁCH
              </div>
            )}
          </div>

          {/* Compact Difficulty Ladder Strip */}
          <div className="grid grid-cols-5 gap-2 border-[1.5px] border-[#14151A] bg-white p-3.5 text-center">
            {[
              { lv: 'LV 1', label: 'Cơ bản', labs: '01–02', color: '#1E40AF' },
              { lv: 'LV 2', label: 'Trung cấp', labs: '03–05', color: '#0D766E' },
              { lv: 'LV 3', label: 'Thực chiến', labs: '06–08', color: '#C8431B' },
              { lv: 'LV 4', label: 'Nâng cao', labs: '09–11', color: '#B45309' },
              { lv: 'LV 5', label: 'Chuyên sâu', labs: '12–13', color: '#A91D3A' },
            ].map((tier) => (
              <div key={tier.lv} className="space-y-0.5">
                <div className="font-mono text-xs font-extrabold tabular-nums" style={{ color: tier.color }}>
                  {tier.lv}
                </div>
                <div className="text-[11px] font-bold text-[#14151A] truncate">{tier.label}</div>
                <div className="font-mono text-[10px] text-[#5E626E]">{tier.labs}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StudyNoticeBanner variant="full" accent="#A91D3A" />

      {/* Global Project Thread Anchor */}
      <section className="panel-editorial bg-halftone p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDCD3] pb-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#14151A]">Dự án cá nhân của bạn (tùy chọn gắn vào ví dụ minh họa)</h2>
            <p className="mt-0.5 text-sm text-[#5E626E]">
              Nhập đề tài riêng để dễ hình dung các ví dụ hướng dẫn trong từng bài. Bạn hoàn toàn tự biến tấu theo trường hợp của mình — file báo cáo nộp lớp không tạo từ đây.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBlueprints}
              className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#0D766E] px-3 py-1.5 text-xs font-bold text-white whitespace-nowrap transition-opacity hover:opacity-90"
            >
              Chưa biết chọn đề tài gì? Mở Xưởng Thiết kế
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-xs font-bold text-[#0D766E]">Tự động lưu</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#3B3E47]">Họ tên sinh viên</span>
            <input
              type="text"
              value={profile.studentName}
              onChange={(e) => onUpdateProfile({ ...profile, studentName: e.target.value })}
              placeholder="Ví dụ: Nguyễn Minh An"
              className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-sm text-[#14151A] placeholder:text-[#8E929E]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#3B3E47]">Chủ đề dự án xuyên suốt</span>
            <input
              type="text"
              value={profile.personalTopic}
              onChange={(e) => onUpdateProfile({ ...profile, personalTopic: e.target.value })}
              placeholder="Ví dụ: Trợ lý ôn thi Kinh tế vi mô"
              className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-sm text-[#14151A] placeholder:text-[#8E929E]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#3B3E47]">Công cụ miễn phí chính</span>
            <select
              value={profile.primaryTool}
              onChange={(e) => onUpdateProfile({ ...profile, primaryTool: e.target.value })}
              className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-sm text-[#14151A]"
            >
              {FREE_TOOLS.map((tool) => (
                <option key={tool} value={tool}>
                  {tool}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-[#3B3E47]">Mốc tự làm thủ công (phút/lần)</span>
            <input
              type="number"
              min={0}
              value={profile.baselineTimeMinutes}
              onChange={(e) => onUpdateProfile({ ...profile, baselineTimeMinutes: e.target.value })}
              placeholder="Ví dụ: 45"
              className="w-full border-[1.5px] border-[#14151A] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#14151A] placeholder:text-[#8E929E]"
            />
          </label>
        </div>

        {/* 1-click starter topic suggestions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-[#5E626E]">Gợi ý chọn nhanh:</span>
          {STARTER_TOPICS.map((topic) => {
            const active = profile.personalTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => onUpdateProfile({ ...profile, personalTopic: topic })}
                className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#14151A] bg-[#14151A] text-white'
                    : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Full-Agent Architecture Map (All 13 Labs -> 1 Agent) */}
      <AgentArchitectureMap mode="full" onOpenLab={onOpenLab} />

      {/* Big Project Midterm & Supplemental Practical Exercises */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#A91D3A] lg:col-span-6 sm:p-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
              <span className="bg-[#A91D3A] px-2 py-0.5 text-white">BIG PROJECT</span>
              <span className="text-[#14151A]">DỰ ÁN GIỮA KỲ · 100 ĐIỂM</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#14151A]">
              Đề bài & Rubric chấm Personal AI Agent (Học tập · Công việc · Đời sống)
            </h2>
            <p className="text-sm text-[#3B3E47]">
              Trang riêng có đầy đủ đề bài gửi sinh viên, cách chứng minh giá trị bằng số liệu Trước vs. Sau, bằng chứng tự làm, kịch bản Demo 4 phút và phiếu chấm 100 điểm tương tác.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={onOpenMidterm}
              className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#14151A] bg-[#A91D3A] px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Mở Dự án giữa kỳ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-[1.5px] border-[#14151A] bg-white p-5 shadow-[4px_4px_0px_#C8431B] lg:col-span-6 sm:p-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
              <span className="text-[#C8431B]">4 BÀI TẬP PHỤ MỞ RỘNG</span>
              <span className="text-[#9CA3AF]">·</span>
              <span className="tabular-nums text-[#14151A]">
                {bonusDoneLabs} / 4 bài · {bonusChecks.done} / {bonusChecks.total} mục
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-[#14151A]">
              Bài tập phụ thực chiến (chọn công cụ, sửa prompt, bóc chat & test thật)
            </h2>
            <p className="text-sm text-[#3B3E47]">
              Bổ sung 4 kỹ năng thực tế ngoài 13 bài chính: chọn đúng mô hình miễn phí, bắt bệnh & viết lại prompt hỏng, chuyển đoạn chat lộn xộn sang bảng/JSON và viết Case Study 1 trang.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={onOpenPractice}
              className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#14151A] bg-[#C8431B] px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Mở 4 bài tập phụ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[#14151A] pb-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo chặng">
            <button
              type="button"
              onClick={() => setPhaseFilter('all')}
              className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                phaseFilter === 'all'
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
              }`}
            >
              Tất cả 4 chặng
            </button>
            {PHASES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseFilter(p.id)}
                className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  phaseFilter === p.id
                    ? 'border-[#14151A] text-white'
                    : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                }`}
                style={{ backgroundColor: phaseFilter === p.id ? p.accent : undefined }}
              >
                {p.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px] sm:flex-none">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E626E]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm lab (RAG, Router, PDF...)"
                aria-label="Tìm kiếm bài lab theo từ khóa"
                className="w-full border-[1.5px] border-[#DFDCD3] bg-white py-1.5 pl-8 pr-7 text-xs text-[#14151A] placeholder:text-[#8E929E] focus:border-[#14151A] sm:w-56"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5E626E] hover:text-[#14151A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc theo cấp độ khó">
              {[
                { id: 'all' as const, label: 'Mọi LV' },
                { id: '1-2' as const, label: 'LV 1–2' },
                { id: '3' as const, label: 'LV 3' },
                { id: '4-5' as const, label: 'LV 4–5' },
              ].map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => setLevelFilter(lv.id)}
                  className={`border px-2.5 py-1.5 font-mono text-[11px] font-bold whitespace-nowrap transition-colors ${
                    levelFilter === lv.id
                      ? 'border-[#14151A] bg-[#14151A] text-white'
                      : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Lọc theo trạng thái">
              {[
                { id: 'all' as const, label: 'Mọi trạng thái' },
                { id: 'not_started' as const, label: 'Chưa bắt đầu' },
                { id: 'in_progress' as const, label: 'Đang làm' },
                { id: 'completed' as const, label: 'Hoàn thành' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    statusFilter === st.id
                      ? 'border-[#14151A] bg-[#F3F1EC] text-[#14151A]'
                      : 'border-transparent text-[#5E626E] hover:text-[#14151A]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Phase Mission Grid with Custom Risograph Artwork */}
        <div className="space-y-12">
          {visiblePhases.every(
            (phase) =>
              labs.filter((l) => {
                if (l.phase !== phase.id) return false;
                if (levelFilter === '1-2' && l.difficultyLevel > 2) return false;
                if (levelFilter === '3' && l.difficultyLevel !== 3) return false;
                if (levelFilter === '4-5' && l.difficultyLevel < 4) return false;
                if (statusFilter !== 'all' && getLabStatus(labsState[l.id]) !== statusFilter) return false;
                if (normalizedQuery) {
                  const haystack = `${l.id} ${l.title} ${l.englishSubtitle} ${l.overview} ${l.bossChallenge.title}`.toLowerCase();
                  if (!haystack.includes(normalizedQuery)) return false;
                }
                return true;
              }).length === 0
          ) && (
            <div className="border-[1.5px] border-dashed border-[#DFDCD3] bg-white p-8 text-center">
              <p className="text-sm font-bold text-[#14151A]">Không tìm thấy bài lab phù hợp bộ lọc hiện tại.</p>
              <button
                type="button"
                onClick={() => {
                  setPhaseFilter('all');
                  setLevelFilter('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="mt-3 border-[1.5px] border-[#14151A] bg-[#14151A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E40AF] hover:border-[#1E40AF]"
              >
                Xóa bộ lọc & hiện đủ 13 bài
              </button>
            </div>
          )}
          {visiblePhases.map((phase) => {
            const phaseLabs = labs.filter((l) => {
              if (l.phase !== phase.id) return false;
              if (levelFilter === '1-2' && l.difficultyLevel > 2) return false;
              if (levelFilter === '3' && l.difficultyLevel !== 3) return false;
              if (levelFilter === '4-5' && l.difficultyLevel < 4) return false;
              if (statusFilter !== 'all' && getLabStatus(labsState[l.id]) !== statusFilter) return false;
              if (normalizedQuery) {
                const haystack = `${l.id} ${l.title} ${l.englishSubtitle} ${l.overview} ${l.bossChallenge.title}`.toLowerCase();
                if (!haystack.includes(normalizedQuery)) return false;
              }
              return true;
            });

            if (phaseLabs.length === 0) return null;

            const phaseDone = labs
              .filter((l) => l.phase === phase.id)
              .reduce((acc, l) => acc + countLabChecks(labsState[l.id]), 0);
            const phaseTotal = labs.filter((l) => l.phase === phase.id).length * 5;

            return (
              <div key={phase.id} className="space-y-4">
                <div className="grid grid-cols-1 items-center gap-4 border-[1.5px] border-[#14151A] bg-white p-4 sm:grid-cols-12 sm:p-5">
                  <div className="overflow-hidden border border-[#DFDCD3] bg-[#F3F1EC] sm:col-span-3 lg:col-span-2">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={phase.artSrc}
                        alt={phase.artAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${phase.artCropClass ?? ''}`}
                      />
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-7 lg:col-span-8">
                    <div className="flex flex-wrap items-baseline gap-2 text-xs">
                      <span className="font-mono font-bold" style={{ color: phase.accent }}>
                        {phase.code}
                      </span>
                      <span aria-hidden="true" className="text-[#9CA3AF]">·</span>
                      <span className="font-mono text-[#5E626E]">{phase.subtitle}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-[#14151A] sm:text-2xl">
                      {phase.title}
                    </h2>
                    <p className="max-w-[68ch] text-sm text-[#3B3E47]">
                      {phase.description}
                    </p>
                  </div>
                  <div className="text-left font-mono text-xs font-bold tabular-nums text-[#14151A] sm:col-span-2 sm:text-right">
                    <div className="text-lg font-extrabold" style={{ color: phase.accent }}>
                      {phaseDone} / {phaseTotal}
                    </div>
                    <div className="text-[11px] font-medium text-[#5E626E]">mục đã kiểm chứng</div>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${
                    phaseLabs.length === 4 ? 'xl:grid-cols-2' : 'xl:grid-cols-3'
                  }`}
                >
                  {phaseLabs.map((lab) => {
                    const labState = labsState[lab.id];
                    const checksDone = countLabChecks(labState);
                    const isDone = checksDone === 5;
                    const bossStatus = labState?.bossStatus ?? 'none';
                    const bossMeta = BOSS_STATUS_META[bossStatus];
                    return (
                      <button
                        key={lab.id}
                        type="button"
                        onClick={() => onOpenLab(lab.id)}
                        className="group flex h-full flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-5 text-left transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#14151A]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-bold tabular-nums" style={{ color: phase.accent }}>
                              LAB {String(lab.number).padStart(2, '0')} / 13
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#3B3E47]">
                              <span>LV {lab.difficultyLevel}</span>
                              <span className="inline-flex items-center gap-[2px]" aria-hidden="true">
                                {LEVEL_SEGMENTS.map((seg) => (
                                  <span
                                    key={seg}
                                    className="inline-block h-2 w-1.5"
                                    style={{
                                      backgroundColor: seg <= lab.difficultyLevel ? phase.accent : '#E5E1D8',
                                    }}
                                  />
                                ))}
                              </span>
                            </span>
                          </div>

                          <h3 className="mt-2.5 text-lg font-extrabold text-[#14151A] group-hover:underline">
                            {lab.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] text-[#5E626E]">
                            {lab.englishSubtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#3B3E47]">
                            {renderInlineCode(lab.overview)}
                          </p>
                          <p className="mt-3 border-t border-dashed border-[#DFDCD3] pt-2.5 text-xs text-[#3B3E47]">
                            <span className="font-bold text-[#14151A]">Thử thách:</span>{' '}
                            {renderInlineCode(lab.bossChallenge.title)}
                            {bossStatus !== 'none' && (
                              <span
                                className="ml-2 inline-block font-mono text-[10px] font-bold"
                                style={{ color: bossMeta.color }}
                              >
                                [{bossMeta.label}]
                              </span>
                            )}
                          </p>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-[#E5E1D8] pt-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#5E626E]">
                              {isDone ? (
                                <span className="inline-flex items-center gap-1 font-bold text-[#0D766E]">
                                  <Check className="h-3.5 w-3.5" /> Hoàn thành
                                </span>
                              ) : checksDone > 0 ? (
                                'Đang thực hiện'
                              ) : (
                                `${lab.difficulty} · ${lab.duration}`
                              )}
                            </span>
                            <span className="font-mono font-bold tabular-nums text-[#14151A]">
                              {checksDone} / 5
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#ECE9E1]">
                            <div
                              className="h-full transition-all duration-200"
                              style={{
                                width: `${(checksDone / 5) * 100}%`,
                                backgroundColor: isDone ? '#0D766E' : phase.accent,
                              }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
