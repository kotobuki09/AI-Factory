import type { MidtermDomainId, MidtermRubricCriterion } from '../data/midterm';
import type { GlobalProjectProfile } from '../types/curriculum';

export const MIDTERM_STORAGE_KEY = 'personal_ai_agent_midterm_v1';

export type RubricTier = 'none' | 'below' | 'pass' | 'excellent';

export const MIDTERM_READINESS_ITEMS = [
  'Đã chốt 1 bài toán thật (Học tập / Công việc / Đời sống) và đo mốc thủ công',
  'Đã tạo README.md 1 trang để người lạ tự chạy được trong < 3 phút',
  'Đã lưu BUILD_LOG.md ghi rõ lịch sử sửa v1 → v2 → v3 và 1 ca lỗi thật',
  'Đã hoàn thành BENCHMARK_5CASES.md gồm đủ ca thường, nhiễu, thiếu nguồn và ca bẫy',
  'Đã kiểm GUARDRAILS.md và xóa sạch secret, .env, dữ liệu nhạy cảm khỏi context/',
  'Đã tập chạy Live Demo đúng khung 4 phút trên phiên chat mới (không dùng ảnh chụp sẵn)',
] as const;

export interface MidtermProgressState {
  domain: MidtermDomainId;
  projectTitle: string;
  baselineMinutes: string;
  agentMinutes: string;
  passesOutOf5: string;
  weeklyRuns: string;
  checklist: [boolean, boolean, boolean, boolean, boolean, boolean];
  rubricScores: Record<string, RubricTier>;
  updatedAt?: string;
}

export function createEmptyMidtermState(): MidtermProgressState {
  return {
    domain: 'study',
    projectTitle: '',
    baselineMinutes: '',
    agentMinutes: '',
    passesOutOf5: '4',
    weeklyRuns: '2',
    checklist: [false, false, false, false, false, false],
    rubricScores: {},
  };
}

export function normalizeMidtermState(raw: unknown): MidtermProgressState {
  const base = createEmptyMidtermState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;
  const validDomains: MidtermDomainId[] = ['study', 'work', 'life'];
  const domain = validDomains.includes(obj.domain as MidtermDomainId)
    ? (obj.domain as MidtermDomainId)
    : base.domain;

  const rawChecks = Array.isArray(obj.checklist) ? obj.checklist : [];
  const checklist: [boolean, boolean, boolean, boolean, boolean, boolean] = [
    Boolean(rawChecks[0]),
    Boolean(rawChecks[1]),
    Boolean(rawChecks[2]),
    Boolean(rawChecks[3]),
    Boolean(rawChecks[4]),
    Boolean(rawChecks[5]),
  ];

  const validTiers: RubricTier[] = ['none', 'below', 'pass', 'excellent'];
  const rubricScores: Record<string, RubricTier> = {};
  if (obj.rubricScores && typeof obj.rubricScores === 'object') {
    for (const [k, v] of Object.entries(obj.rubricScores as Record<string, unknown>)) {
      if (validTiers.includes(v as RubricTier)) {
        rubricScores[k] = v as RubricTier;
      }
    }
  }

  return {
    domain,
    projectTitle: typeof obj.projectTitle === 'string' ? obj.projectTitle : '',
    baselineMinutes: typeof obj.baselineMinutes === 'string' ? obj.baselineMinutes : '',
    agentMinutes: typeof obj.agentMinutes === 'string' ? obj.agentMinutes : '',
    passesOutOf5: typeof obj.passesOutOf5 === 'string' ? obj.passesOutOf5 : base.passesOutOf5,
    weeklyRuns: typeof obj.weeklyRuns === 'string' ? obj.weeklyRuns : base.weeklyRuns,
    checklist,
    rubricScores,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : undefined,
  };
}

export function safeLoadMidtermState(storage?: Pick<Storage, 'getItem'>): MidtermProgressState {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return createEmptyMidtermState();
  try {
    const raw = target.getItem(MIDTERM_STORAGE_KEY);
    return raw ? normalizeMidtermState(JSON.parse(raw)) : createEmptyMidtermState();
  } catch {
    return createEmptyMidtermState();
  }
}

export function safeSaveMidtermState(
  state: MidtermProgressState,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(
      MIDTERM_STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function tierMultiplier(tier: RubricTier): number {
  if (tier === 'excellent') return 1;
  if (tier === 'pass') return 0.7;
  if (tier === 'below') return 0.3;
  return 0;
}

export function calculateRubricScore(
  rubricScores: Record<string, RubricTier>,
  rubric: MidtermRubricCriterion[]
): { earned: number; max: number; percent: number; gradedCount: number; band: string } {
  let max = 0;
  let earnedRaw = 0;
  let gradedCount = 0;

  for (const item of rubric) {
    max += item.maxPoints;
    const tier = rubricScores[item.id] ?? 'none';
    if (tier !== 'none') gradedCount += 1;
    earnedRaw += item.maxPoints * tierMultiplier(tier);
  }

  const earned = Math.round(earnedRaw * 10) / 10;
  const percent = max === 0 ? 0 : Math.round((earned / max) * 100);
  let band = 'Chưa chấm đủ';
  if (gradedCount > 0) {
    if (percent >= 85) band = 'Xuất sắc';
    else if (percent >= 70) band = 'Khá / Tốt';
    else if (percent >= 55) band = 'Đạt yêu cầu';
    else band = 'Cần bổ sung';
  }

  return { earned, max, percent, gradedCount, band };
}

export function calculateMidtermValueMetrics(
  baselineStr: string,
  agentStr: string,
  passesStr: string,
  weeklyRunsStr: string
): {
  valid: boolean;
  savedPerRun: number;
  savedPercent: number;
  semesterHoursSaved: number;
  passRatePercent: number;
  verdict: string;
} {
  const baseline = Number(baselineStr);
  const agent = Number(agentStr);
  const passesRaw = Number(passesStr);
  const weeklyRuns = Number(weeklyRunsStr);

  if (
    !Number.isFinite(baseline) ||
    !Number.isFinite(agent) ||
    baseline <= 0 ||
    agent < 0
  ) {
    return {
      valid: false,
      savedPerRun: 0,
      savedPercent: 0,
      semesterHoursSaved: 0,
      passRatePercent: 0,
      verdict: 'Nhập mốc tự làm (> 0 phút) và thời gian dùng Agent để tính bằng chứng giá trị.',
    };
  }

  const savedPerRun = Math.round((baseline - agent) * 10) / 10;
  const savedPercent = Math.round(((baseline - agent) / baseline) * 100);
  const runs = Number.isFinite(weeklyRuns) && weeklyRuns > 0 ? weeklyRuns : 0;
  const semesterHoursSaved = Math.round(((savedPerRun * runs * 15) / 60) * 10) / 10;
  const clampedPasses = Number.isFinite(passesRaw) ? Math.min(5, Math.max(0, passesRaw)) : 0;
  const passRatePercent = Math.round((clampedPasses / 5) * 100);

  let verdict = 'Chưa mang lại lợi ích thời gian — cần đơn giản hóa quy trình hoặc kiểm lại prompt.';
  if (savedPercent >= 40 && clampedPasses >= 4) {
    verdict = 'Giá trị thuyết phục cao: vừa tiết kiệm thời gian rõ rệt, vừa đạt độ tin cậy tốt (>= 4/5 ca).';
  } else if (savedPercent >= 20 && clampedPasses >= 3) {
    verdict = 'Giá trị đạt chuẩn: có lợi ích đo được, nên tối ưu thêm các ca còn lỗi để tăng tỉ lệ dùng ngay.';
  } else if (savedPercent > 0) {
    verdict = 'Tiết kiệm còn khiêm tốn hoặc tỉ lệ đạt chưa cao — cần ghi rõ phần nào Agent vẫn làm kém.';
  }

  return { valid: true, savedPerRun, savedPercent, semesterHoursSaved, passRatePercent, verdict };
}

export function countMidtermChecklist(state: MidtermProgressState): { done: number; total: number } {
  const done = state.checklist.reduce((acc, item) => acc + (item ? 1 : 0), 0);
  return { done, total: state.checklist.length };
}

export function generateStudentMidtermSummary(
  state: MidtermProgressState,
  profile: GlobalProjectProfile,
  rubric: MidtermRubricCriterion[]
): string {
  const score = calculateRubricScore(state.rubricScores, rubric);
  const value = calculateMidtermValueMetrics(
    state.baselineMinutes || profile.baselineTimeMinutes,
    state.agentMinutes,
    state.passesOutOf5,
    state.weeklyRuns
  );
  const domainLabels: Record<MidtermDomainId, string> = {
    study: 'Học tập & Nghiên cứu',
    work: 'Công việc & Dự án nhóm',
    life: 'Đời sống & Quản lý cá nhân',
  };
  const tierLabels: Record<RubricTier, string> = {
    none: 'Chưa chấm',
    below: 'Chưa đạt',
    pass: 'Đạt',
    excellent: 'Xuất sắc',
  };
  const projectName =
    state.projectTitle.trim() || profile.personalTopic.trim() || '(Chưa đặt tên dự án)';

  const lines = [
    `# PHIẾU TỔNG KẾT & CHẤM ĐIỂM DỰ ÁN GIỮA KỲ`,
    `- Sinh viên: ${profile.studentName.trim() || '(Chưa nhập)'}`,
    `- Tên dự án: ${projectName}`,
    `- Hướng đề tài: ${domainLabels[state.domain]}`,
    `- Công cụ chính: ${profile.primaryTool}`,
    '',
    '## Bằng chứng giá trị (Tự khai báo)',
    value.valid
      ? `- Tự làm: ${state.baselineMinutes || profile.baselineTimeMinutes} phút/lần -> Dùng Agent: ${state.agentMinutes} phút/lần (tiết kiệm ${value.savedPerRun} phút, ${value.savedPercent}%)`
      : '- Chưa nhập đủ số liệu thời gian.',
    value.valid
      ? `- Tỉ lệ đạt trên 5 ca: ${state.passesOutOf5}/5 (${value.passRatePercent}%) · Ước tính học kỳ 15 tuần: ${value.semesterHoursSaved} giờ`
      : '',
    '',
    `## Điểm theo Rubric (${score.earned} / ${score.max} điểm · ${score.band})`,
    ...rubric.map((r) => {
      const t = state.rubricScores[r.id] ?? 'none';
      const pts = Math.round(r.maxPoints * tierMultiplier(t) * 10) / 10;
      return `- ${r.title}: **${pts}/${r.maxPoints}** (${tierLabels[t]})`;
    }),
    '',
    `## Danh sách kiểm tra sẵn sàng (${countMidtermChecklist(state).done} / ${state.checklist.length})`,
    ...MIDTERM_READINESS_ITEMS.map(
      (item, idx) => `${state.checklist[idx] ? '[x]' : '[ ]'} ${item}`
    ),
  ];

  return lines.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')).join('\n');
}
