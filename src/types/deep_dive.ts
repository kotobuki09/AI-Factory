export interface VocabTerm {
  term: string;
  meaning: string;
}

export interface FailurePlaybookRow {
  symptom: string;
  rootCause: string;
  quickFix: string;
}

export interface GradedPracticeTier {
  tier: 1 | 2 | 3;
  label: string;
  title: string;
  task: string;
  deliverable: string;
  hint: string;
}

export interface ConceptCheckQuestion {
  id: string;
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface LabDeepDive {
  labId: string;
  mentalModelTitle: string;
  mentalModelBody: string;
  ruleOfThumb: string;
  vocabulary: VocabTerm[];
  failurePlaybook: [FailurePlaybookRow, FailurePlaybookRow, FailurePlaybookRow];
  gradedPractice: [GradedPracticeTier, GradedPracticeTier, GradedPracticeTier];
  conceptQuiz: [ConceptCheckQuestion, ConceptCheckQuestion];
}
