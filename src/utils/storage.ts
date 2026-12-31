import type {
  AppBackupPayload,
  GlobalProjectProfile,
  LabDefinition,
  LabProgressState,
} from '../types/curriculum';
import {
  countBonusChecks,
  countCompletedBonusLabs,
  normalizeBonusState,
  type BonusProgressState,
} from './bonus';
import { normalizeDeepDiveStore, type DeepDiveStore } from './deep_dive';
import {
  calculateRubricScore,
  countMidtermChecklist,
  normalizeMidtermState,
  type MidtermProgressState,
} from './midterm';
import { MIDTERM_RUBRIC } from '../data/midterm';

export const PROFILE_STORAGE_KEY = 'personal_ai_agent_profile_v1';

export function getLabStorageKey(labId: string): string {
  return `personal_ai_agent_${labId}_v1`;
}

export function createEmptyLabState(): LabProgressState {
  return {
    checks: [false, false, false, false, false],
    topic: '',
    toolUsed: '',
    reflection: '',
    baselineMetric: '',
    bossStatus: 'none',
  };
}

export function createEmptyProfile(): GlobalProjectProfile {
  return {
    studentName: '',
    personalTopic: '',
    primaryTool: 'Gemini Free',
    baselineTimeMinutes: '',
  };
}

export function normalizeLabState(raw: unknown): LabProgressState {
  const base = createEmptyLabState();
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const obj = raw as Record<string, unknown>;
  const rawChecks = Array.isArray(obj.checks) ? obj.checks : [];
  const checks: [boolean, boolean, boolean, boolean, boolean] = [
    Boolean(rawChecks[0]),
    Boolean(rawChecks[1]),
    Boolean(rawChecks[2]),
    Boolean(rawChecks[3]),
    Boolean(rawChecks[4]),
  ];
  const validBoss = ['none', 'in_progress', 'pass', 'excellent'] as const;
  const bossStatus = validBoss.includes(obj.bossStatus as (typeof validBoss)[number])
    ? (obj.bossStatus as LabProgressState['bossStatus'])
    : 'none';
  return {
    checks,
    topic: typeof obj.topic === 'string' ? obj.topic : '',
    toolUsed: typeof obj.toolUsed === 'string' ? obj.toolUsed : '',
    reflection: typeof obj.reflection === 'string' ? obj.reflection : '',
    baselineMetric: typeof obj.baselineMetric === 'string' ? obj.baselineMetric : '',
    bossStatus,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : undefined,
  };
}

export function normalizeProfile(raw: unknown): GlobalProjectProfile {
  const base = createEmptyProfile();
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const obj = raw as Record<string, unknown>;
  return {
    studentName: typeof obj.studentName === 'string' ? obj.studentName : '',
    personalTopic: typeof obj.personalTopic === 'string' ? obj.personalTopic : '',
    primaryTool: typeof obj.primaryTool === 'string' && obj.primaryTool ? obj.primaryTool : base.primaryTool,
    baselineTimeMinutes: typeof obj.baselineTimeMinutes === 'string' ? obj.baselineTimeMinutes : '',
  };
}

export function safeLoadProfile(storage?: Pick<Storage, 'getItem'>): GlobalProjectProfile {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return createEmptyProfile();
  try {
    const raw = target.getItem(PROFILE_STORAGE_KEY);
    return raw ? normalizeProfile(JSON.parse(raw)) : createEmptyProfile();
  } catch {
    return createEmptyProfile();
  }
}

export function safeSaveProfile(
  profile: GlobalProjectProfile,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function safeLoadLabState(
  labId: string,
  storage?: Pick<Storage, 'getItem'>
): LabProgressState {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return createEmptyLabState();
  try {
    const raw = target.getItem(getLabStorageKey(labId));
    return raw ? normalizeLabState(JSON.parse(raw)) : createEmptyLabState();
  } catch {
    return createEmptyLabState();
  }
}

export function safeSaveLabState(
  labId: string,
  state: LabProgressState,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(
      getLabStorageKey(labId),
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function countLabChecks(state: LabProgressState | undefined): number {
  if (!state) return 0;
  return state.checks.reduce((acc, done) => acc + (done ? 1 : 0), 0);
}

export function getLabStatus(state: LabProgressState | undefined): 'not_started' | 'in_progress' | 'completed' {
  const count = countLabChecks(state);
  if (count === 0) return 'not_started';
  if (count === 5) return 'completed';
  return 'in_progress';
}

export function countConqueredBosses(
  labIds: string[],
  labsState: Record<string, LabProgressState>
): number {
  let count = 0;
  for (const id of labIds) {
    const st = labsState[id]?.bossStatus;
    if (st === 'pass' || st === 'excellent') count += 1;
  }
  return count;
}

export function calculateOverallProgress(
  labIds: string[],
  labsState: Record<string, LabProgressState>
): { completedChecks: number; totalChecks: number; completedLabs: number; percent: number } {
  const totalChecks = labIds.length * 5;
  let completedChecks = 0;
  let completedLabs = 0;
  for (const id of labIds) {
    const c = countLabChecks(labsState[id]);
    completedChecks += c;
    if (c === 5) completedLabs += 1;
  }
  const percent = totalChecks === 0 ? 0 : Math.round((completedChecks / totalChecks) * 100);
  return { completedChecks, totalChecks, completedLabs, percent };
}

export function interpolatePrompt(template: string, topic: string): string {
  const cleanTopic = topic.trim() || 'ôn thi môn Kinh tế vi mô';
  return template.replace(/\{\{topic\}\}/g, cleanTopic);
}

export function formatLabSummary(
  lab: LabDefinition,
  state: LabProgressState,
  profile: GlobalProjectProfile
): string {
  const doneCount = countLabChecks(state);
  const topic = state.topic.trim() || profile.personalTopic.trim() || '(Chưa nhập)';
  const tool = state.toolUsed.trim() || profile.primaryTool.trim() || '(Chưa chọn)';
  const reflection = state.reflection.trim() || '(Chưa viết phản tư)';
  const checklistLines = lab.checklist
    .map((item, idx) => `${state.checks[idx] ? '[x]' : '[ ]'} ${item}`)
    .join('\n');

  return [
    `=== BÁO CÁO ${lab.id.toUpperCase()}: ${lab.title} ===`,
    `Sinh viên: ${profile.studentName.trim() || '(Chưa nhập)'}`,
    `Chủ đề cá nhân: ${topic}`,
    `Công cụ đã dùng: ${tool}`,
    `Tiến độ xác minh: ${doneCount} / 5`,
    state.baselineMetric ? `Chỉ số nền (Baseline): ${state.baselineMetric}` : '',
    '',
    'Danh sách kiểm tra:',
    checklistLines,
    '',
    'Phản tư ngắn:',
    reflection,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

export interface PortfolioExtras {
  bonusState?: BonusProgressState;
  midtermState?: MidtermProgressState;
}

export function formatFullPortfolioReport(
  labs: LabDefinition[],
  labsState: Record<string, LabProgressState>,
  profile: GlobalProjectProfile,
  extras?: PortfolioExtras
): string {
  const overall = calculateOverallProgress(
    labs.map((l) => l.id),
    labsState
  );
  const conquered = countConqueredBosses(
    labs.map((l) => l.id),
    labsState
  );
  const bossLabels: Record<string, string> = {
    none: 'Chưa thử',
    in_progress: 'Đang giải',
    pass: 'Đạt chuẩn',
    excellent: 'Xuất sắc',
  };
  const header = [
    '# GHI CHÚ CÁ NHÂN & TIẾN ĐỘ: XƯỞNG AGENT (13 THỬ THÁCH)',
    '(Bản ghi chú tự học trên trình duyệt — KHÔNG phải file báo cáo nộp trên lớp)',
    `Sinh viên: ${profile.studentName.trim() || '(Chưa nhập)'}`,
    `Đề tài dự án cá nhân: ${profile.personalTopic.trim() || '(Chưa nhập)'}`,
    `Công cụ chính: ${profile.primaryTool.trim() || '(Chưa chọn)'}`,
    profile.baselineTimeMinutes ? `Thời gian làm thủ công ban đầu: ${profile.baselineTimeMinutes} phút/lần` : '',
    `Tiến độ xác minh: ${overall.completedChecks} / ${overall.totalChecks} mục (${overall.percent}%) · ${overall.completedLabs} / ${labs.length} lab hoàn thành`,
    `Thử thách thực chiến đã vượt: ${conquered} / ${labs.length}`,
  ].filter(Boolean);

  if (extras?.bonusState) {
    const bChecks = countBonusChecks(extras.bonusState);
    const bLabs = countCompletedBonusLabs(extras.bonusState);
    header.push(`Bài tập phụ thực chiến: ${bLabs} / 4 bài · ${bChecks.done} / ${bChecks.total} mục`);
  }

  if (extras?.midtermState) {
    const mtScore = calculateRubricScore(extras.midtermState.rubricScores, MIDTERM_RUBRIC);
    const mtReady = countMidtermChecklist(extras.midtermState);
    header.push(
      `Dự án giữa kỳ (Big Project): ${mtScore.earned} / ${mtScore.max} điểm (${mtScore.band}) · Tự rà soát ${mtReady.done} / ${mtReady.total} mục`
    );
  }

  header.push('');

  const labLines = labs.map((lab) => {
    const st = labsState[lab.id] ?? createEmptyLabState();
    const c = countLabChecks(st);
    const bLabel = bossLabels[st.bossStatus ?? 'none'] ?? 'Chưa thử';
    const ref = st.reflection.trim() ? ` — Phản tư: ${st.reflection.trim()}` : '';
    return `- ${lab.id.toUpperCase()} [LV ${lab.difficultyLevel}] (${lab.title}): ${c}/5 · Thử thách: ${bLabel}${ref}`;
  });

  return [...header, ...labLines].join('\n');
}

export interface FullBackupPayload extends AppBackupPayload {
  bonus?: BonusProgressState;
  deepDive?: DeepDiveStore;
  midterm?: MidtermProgressState;
}

export function parseBackupPayload(jsonText: string, validLabIds: string[]): FullBackupPayload | null {
  try {
    const parsed = JSON.parse(jsonText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.labs !== 'object' || !parsed.labs) {
      return null;
    }
    const validSet = new Set(validLabIds);
    const labsInput = parsed.labs as Record<string, unknown>;
    const normalizedLabs: Record<string, LabProgressState> = {};
    for (const key of Object.keys(labsInput)) {
      if (validSet.has(key)) {
        normalizedLabs[key] = normalizeLabState(labsInput[key]);
      }
    }
    return {
      version: parsed.bonus || parsed.deepDive || parsed.midterm ? 2 : 1,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
      profile: normalizeProfile(parsed.profile),
      labs: normalizedLabs,
      bonus: parsed.bonus ? normalizeBonusState(parsed.bonus) : undefined,
      deepDive: parsed.deepDive ? normalizeDeepDiveStore(parsed.deepDive) : undefined,
      midterm: parsed.midterm ? normalizeMidtermState(parsed.midterm) : undefined,
    };
  } catch {
    return null;
  }
}
