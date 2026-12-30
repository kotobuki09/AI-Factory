export type PhaseId = 1 | 2 | 3 | 4;

export interface PhaseMeta {
  id: PhaseId;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  accentDark: string;
  accentEnd: string;
  gradient: string;
  softBg: string;
  heroWash: string;
  borderTint: string;
  artSrc: string;
  artAlt: string;
  artCropClass?: string;
  labIds: string[];
}

export interface BreakdownCard {
  index: string;
  title: string;
  term: string;
  summary: string;
}

export interface ComparisonRow {
  criterion: string;
  trackA: string;
  trackB: string;
}

export interface ExperimentTrack {
  label: string;
  title: string;
  steps: string[];
  prompt: string;
  note: string;
}

export interface ShowcaseTrack {
  label: string;
  verdict: string;
  outputTitle: string;
  outputBody: string;
  issuesOrWins: string[];
}

export interface LabDefinition {
  id: string;
  fileName: string;
  number: number;
  phase: PhaseId;
  title: string;
  englishSubtitle: string;
  overview: string;
  duration: string;
  tools: string;
  difficulty: 'Cơ bản' | 'Trung cấp' | 'Thực chiến' | 'Nâng cao' | 'Chuyên sâu';
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  bossChallenge: {
    title: string;
    scenario: string;
    constraint: string;
    passCriteria: string;
  };
  heroSvgVariant:
    | 'prompt'
    | 'skill'
    | 'tools'
    | 'rag'
    | 'context'
    | 'pipeline'
    | 'workspace'
    | 'router'
    | 'workflow'
    | 'critic'
    | 'guardrail'
    | 'benchmark'
    | 'packaging';
  objectives: [string, string, string];
  mentorTip: string;
  commonPitfall: string;
  coreConcept: {
    intro: string;
    trackAFlow: [string, string, string];
    trackBFlow: [string, string, string];
    cards: BreakdownCard[];
  };
  simulatorMeta: {
    title: string;
    instruction: string;
  };
  experiment: {
    topicHint: string;
    trackA: ExperimentTrack;
    trackB: ExperimentTrack;
  };
  showcase: {
    trackA: ShowcaseTrack;
    trackB: ShowcaseTrack;
    comparisonRows: [ComparisonRow, ComparisonRow, ComparisonRow];
  };
  checklist: [string, string, string, string, string];
  reflectionPrompt: string;
  isMilestone?: boolean;
  milestoneNote?: string;
}

export type BossChallengeStatus = 'none' | 'in_progress' | 'pass' | 'excellent';

export interface LabArtifactTemplate {
  labId: string;
  filePath: string;
  purpose: string;
  content: string;
  rubric: {
    basic: string;
    pass: string;
    excellent: string;
  };
}

export interface LabProgressState {
  checks: [boolean, boolean, boolean, boolean, boolean];
  topic: string;
  toolUsed: string;
  reflection: string;
  baselineMetric?: string;
  bossStatus?: BossChallengeStatus;
  updatedAt?: string;
}

export interface GlobalProjectProfile {
  studentName: string;
  personalTopic: string;
  primaryTool: string;
  baselineTimeMinutes: string;
}

export interface AppBackupPayload {
  version: number;
  exportedAt: string;
  profile: GlobalProjectProfile;
  labs: Record<string, LabProgressState>;
}

export interface UpgradeItem {
  area: string;
  original: string;
  upgraded: string;
  impact: string;
}

export interface PacingWeek {
  week: string;
  labId: string;
  phase: PhaseId;
  focus: string;
  deliverable: string;
  inClassMinutes: string;
}

export interface RubricCriterion {
  criterion: string;
  weight: string;
  description: string;
  passThreshold: string;
}
