export type PosterNodeRole = 'input' | 'process' | 'guard' | 'output';

export interface PosterDiagramNode {
  code: '01' | '02' | '03' | '04';
  label: string;
  techTag: string;
  role: PosterNodeRole;
}

export interface PosterConceptCard {
  techTerm: string;
  plainMeaning: string;
  contrastBefore: string;
  contrastAfter: string;
}

export interface LabConceptPoster {
  labId: string;
  summary30s: {
    whatIsIt: string;
    whyNeedIt: string;
    whatChanges: string;
    coreTechTerms: [string, string, string];
  };
  poster: {
    posterCode: string;
    headline: string;
    metaphor: string;
    diagramNodes: [PosterDiagramNode, PosterDiagramNode, PosterDiagramNode, PosterDiagramNode];
    conceptDeepDive: [PosterConceptCard, PosterConceptCard, PosterConceptCard];
    useWhen: [string, string];
    avoidWhen: [string, string];
    goldenRule: string;
    selfCheckQuestion: string;
  };
}
