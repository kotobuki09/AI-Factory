import {
  HallucinationToolDuel,
  PromptPrecisionBuilder,
  SkillCartridgeSimulator,
} from './SimulatorsPhase1';
import {
  ContextSignalLab,
  GroundingTrapDetector,
  PipelineDebugger,
} from './SimulatorsPhase2';
import {
  FourStepChainRunner,
  RouterChallengeGame,
  WorkspaceFileExplorer,
} from './SimulatorsPhase3';
import {
  DraftCriticInspector,
  HitlFirewallConsole,
  LiveRoiCalculator,
  OralAuditTrainer,
} from './SimulatorsPhase4';

export function LabSimulator({ labId, accent }: { labId: string; accent: string }) {
  switch (labId) {
    case 'lab01':
      return <PromptPrecisionBuilder accent={accent} />;
    case 'lab02':
      return <SkillCartridgeSimulator accent={accent} />;
    case 'lab03':
      return <HallucinationToolDuel accent={accent} />;
    case 'lab04':
      return <GroundingTrapDetector accent={accent} />;
    case 'lab05':
      return <ContextSignalLab accent={accent} />;
    case 'lab06':
      return <PipelineDebugger accent={accent} />;
    case 'lab07':
      return <WorkspaceFileExplorer accent={accent} />;
    case 'lab08':
      return <RouterChallengeGame accent={accent} />;
    case 'lab09':
      return <FourStepChainRunner accent={accent} />;
    case 'lab10':
      return <DraftCriticInspector accent={accent} />;
    case 'lab11':
      return <HitlFirewallConsole accent={accent} />;
    case 'lab12':
      return <LiveRoiCalculator accent={accent} />;
    case 'lab13':
      return <OralAuditTrainer accent={accent} />;
    default:
      return null;
  }
}
