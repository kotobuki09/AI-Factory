import type { ConceptCheckQuestion } from '../types/deep_dive';

export const DEEP_DIVE_STORAGE_KEY = 'personal_ai_agent_deep_v1';

export interface LabDeepState {
  tierChecks: [boolean, boolean, boolean];
  quizPicks: Record<string, number>;
}

export type DeepDiveStore = Record<string, LabDeepState>;

export function createEmptyLabDeepState(): LabDeepState {
  return {
    tierChecks: [false, false, false],
    quizPicks: {},
  };
}

export function normalizeDeepDiveStore(raw: unknown): DeepDiveStore {
  if (!raw || typeof raw !== 'object') return {};
  const obj = raw as Record<string, unknown>;
  const out: DeepDiveStore = {};
  for (const key of Object.keys(obj)) {
    const entry = obj[key];
    if (!entry || typeof entry !== 'object') continue;
    const e = entry as Record<string, unknown>;
    const arr = Array.isArray(e.tierChecks) ? e.tierChecks : [];
    const tierChecks: [boolean, boolean, boolean] = [
      Boolean(arr[0]),
      Boolean(arr[1]),
      Boolean(arr[2]),
    ];
    const quizPicks: Record<string, number> = {};
    if (e.quizPicks && typeof e.quizPicks === 'object') {
      const qObj = e.quizPicks as Record<string, unknown>;
      for (const qId of Object.keys(qObj)) {
        const val = qObj[qId];
        if (typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= 2) {
          quizPicks[qId] = val;
        }
      }
    }
    out[key] = { tierChecks, quizPicks };
  }
  return out;
}

export function safeLoadDeepDiveStore(storage?: Pick<Storage, 'getItem'>): DeepDiveStore {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return {};
  try {
    const raw = target.getItem(DEEP_DIVE_STORAGE_KEY);
    return raw ? normalizeDeepDiveStore(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

export function safeSaveDeepDiveStore(
  store: DeepDiveStore,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(DEEP_DIVE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function scoreLabConceptQuiz(
  questions: [ConceptCheckQuestion, ConceptCheckQuestion],
  picks: Record<string, number>
): { correct: number; answered: number; total: number } {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    const val = picks[q.id];
    if (typeof val !== 'number') continue;
    answered += 1;
    if (val === q.correctIndex) correct += 1;
  }
  return { correct, answered, total: questions.length };
}

export function countTierChecks(state: LabDeepState | undefined): number {
  if (!state) return 0;
  return state.tierChecks.filter(Boolean).length;
}
