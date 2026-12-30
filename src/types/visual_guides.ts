export type FlowBadgeKind = 'INPUT' | 'THINK' | 'MEMORY' | 'TOOL' | 'GUARD' | 'VERIFY' | 'OUTPUT';

export interface ArchitectureNode {
  id: string;
  order: number;
  label: string;
  techLabel: string;
  stage: 'intake' | 'brain' | 'safety' | 'outcome';
  phaseId: 1 | 2 | 3 | 4;
  analogy: string;
  roleSummary: string;
  labIds: string[];
  col: number;
  row: number;
}

export interface ExecutionStep {
  stepNumber: 1 | 2 | 3 | 4;
  title: string;
  badge: FlowBadgeKind;
  analogy: string;
  inputSample: string;
  internalAction: string;
  outputSample: string;
  failureRisk: string;
}

export interface AnatomySegment {
  id: string;
  tag: string;
  techLabel: string;
  snippet: string;
  color: string;
  analogy: string;
  whyItMatters: string;
  ifMissing: string;
}

export interface StripPanel {
  stepLabel: string;
  title: string;
  caption: string;
  techTag: string;
  icon: 'chat' | 'bomb' | 'broken' | 'blueprint' | 'shield' | 'check' | 'files' | 'search' | 'route' | 'clock' | 'gauge';
}

export interface LabVisualGuide {
  labId: string;
  architectureSlotId: string;
  oneLineAnalogy: string;
  executionTitle: string;
  executionSteps: [ExecutionStep, ExecutionStep, ExecutionStep, ExecutionStep];
  anatomyTitle: string;
  anatomyFileLabel: string;
  anatomySegments: AnatomySegment[];
  beforeStrip: {
    heading: string;
    analogy: string;
    panels: [StripPanel, StripPanel, StripPanel];
  };
  afterStrip: {
    heading: string;
    analogy: string;
    panels: [StripPanel, StripPanel, StripPanel];
  };
}
