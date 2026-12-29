import type { BonusLabId, ModelMatchQuestion } from '../data/bonus_labs';

export const BONUS_STORAGE_KEY = 'personal_ai_agent_bonus_v1';

export interface BonusLabProgress {
  checks: [boolean, boolean, boolean];
}

export interface FrictionNote {
  id: string;
  issue: string;
  fix: string;
}

export interface BonusProgressState {
  labs: Record<BonusLabId, BonusLabProgress>;
  modelQuizBest: number;
  frictionNotes: FrictionNote[];
  updatedAt?: string;
}

export const ALL_BONUS_IDS: BonusLabId[] = [
  'model-pick',
  'prompt-debug',
  'chat-to-schema',
  'stranger-test',
];

export function createEmptyBonusState(): BonusProgressState {
  return {
    labs: {
      'model-pick': { checks: [false, false, false] },
      'prompt-debug': { checks: [false, false, false] },
      'chat-to-schema': { checks: [false, false, false] },
      'stranger-test': { checks: [false, false, false] },
    },
    modelQuizBest: 0,
    frictionNotes: [],
  };
}

export function normalizeBonusState(raw: unknown): BonusProgressState {
  const base = createEmptyBonusState();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;
  const rawLabs =
    obj.labs && typeof obj.labs === 'object'
      ? (obj.labs as Record<string, unknown>)
      : {};

  for (const id of ALL_BONUS_IDS) {
    const item = rawLabs[id];
    if (item && typeof item === 'object') {
      const checksArr = Array.isArray((item as Record<string, unknown>).checks)
        ? ((item as Record<string, unknown>).checks as unknown[])
        : [];
      base.labs[id] = {
        checks: [Boolean(checksArr[0]), Boolean(checksArr[1]), Boolean(checksArr[2])],
      };
    }
  }

  base.modelQuizBest =
    typeof obj.modelQuizBest === 'number' && Number.isFinite(obj.modelQuizBest)
      ? Math.max(0, Math.min(4, Math.floor(obj.modelQuizBest)))
      : 0;

  if (Array.isArray(obj.frictionNotes)) {
    base.frictionNotes = obj.frictionNotes
      .filter((n): n is Record<string, unknown> => Boolean(n && typeof n === 'object'))
      .map((n, idx) => ({
        id: typeof n.id === 'string' && n.id ? n.id : `f-${idx}`,
        issue: typeof n.issue === 'string' ? n.issue : '',
        fix: typeof n.fix === 'string' ? n.fix : '',
      }))
      .slice(0, 10);
  }

  if (typeof obj.updatedAt === 'string') {
    base.updatedAt = obj.updatedAt;
  }
  return base;
}

export function safeLoadBonusState(storage?: Pick<Storage, 'getItem'>): BonusProgressState {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return createEmptyBonusState();
  try {
    const raw = target.getItem(BONUS_STORAGE_KEY);
    return raw ? normalizeBonusState(JSON.parse(raw)) : createEmptyBonusState();
  } catch {
    return createEmptyBonusState();
  }
}

export function safeSaveBonusState(
  state: BonusProgressState,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(
      BONUS_STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function countBonusChecks(state: BonusProgressState): { done: number; total: number } {
  let done = 0;
  for (const id of ALL_BONUS_IDS) {
    done += state.labs[id].checks.filter(Boolean).length;
  }
  return { done, total: ALL_BONUS_IDS.length * 3 };
}

export function countCompletedBonusLabs(state: BonusProgressState): number {
  return ALL_BONUS_IDS.filter((id) => state.labs[id].checks.every(Boolean)).length;
}

export function scoreModelMatchQuiz(
  questions: ModelMatchQuestion[],
  picks: Record<string, string>
): { correct: number; answered: number; total: number } {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    const chosen = picks[q.id];
    if (!chosen) continue;
    answered += 1;
    if (chosen === q.recommended) correct += 1;
  }
  return { correct, answered, total: questions.length };
}

export interface ExtractedChatTask {
  id: string;
  task: string;
  owner: string;
  deadline: string;
  status: string;
  note: string;
}

export function extractStructuredSampleTasks(options: {
  dropChatter: boolean;
  resolveLatestDeadline: boolean;
  flagMissingOwner: boolean;
}): ExtractedChatTask[] {
  const tasks: ExtractedChatTask[] = [
    {
      id: 'T01',
      task: 'Nộp báo cáo slide nhóm',
      owner: 'Cả nhóm',
      deadline: options.resolveLatestDeadline ? '17:00 Thứ 6 (Mới nhất)' : 'Thứ 5 (Bản cũ bị ghi đè!)',
      status: options.resolveLatestDeadline ? 'Đã chốt' : 'Xung đột hạn',
      note: options.resolveLatestDeadline
        ? 'Đã cập nhật theo tin nhắn Trang lúc 08:20.'
        : 'Đang giữ nhầm hạn cũ từ tin nhắn lúc 08:12.',
    },
    {
      id: 'T02',
      task: 'Phân tích số liệu',
      owner: 'Lan',
      deadline: 'Tối Thứ 4',
      status: 'Đang làm',
      note: 'Lan tự nhận lúc 08:14.',
    },
    {
      id: 'T03',
      task: 'Thiết kế slide & in ấn',
      owner: options.flagMissingOwner ? 'CHƯA PHÂN CÔNG' : 'Huy (đoán nhầm)',
      deadline: 'CẦN XÁC NHẬN',
      status: options.flagMissingOwner ? 'Chờ họp chốt' : 'Rủi ro giao nhầm',
      note: options.flagMissingOwner
        ? 'Huy chỉ hỏi ai làm, chưa ai nhận.'
        : 'Rủi ro AI gán nhầm người chỉ vì tên xuất hiện gần câu hỏi.',
    },
    {
      id: 'T04',
      task: 'Viết bản tóm tắt 1 trang',
      owner: options.flagMissingOwner ? 'CHƯA PHÂN CÔNG' : 'Minh (đoán nhầm)',
      deadline: 'CẦN XÁC NHẬN ("cuối tuần")',
      status: 'Mơ hồ',
      note: 'Chưa rõ ngày/giờ cứng.',
    },
  ];

  if (!options.dropChatter) {
    tasks.push({
      id: 'NOISE',
      task: 'Hỏi quán cà phê hôm qua ở đâu',
      owner: 'Minh',
      deadline: '—',
      status: 'Rác hội thoại',
      note: 'Dòng tán gẫu không liên quan công việc.',
    });
  }

  return tasks;
}
