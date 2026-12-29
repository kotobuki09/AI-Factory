import { DEEP_DIVE_PART1 } from './deep_dive_part1';
import { DEEP_DIVE_PART2 } from './deep_dive_part2';
import { DEEP_DIVE_PART3 } from './deep_dive_part3';
import type { LabDeepDive } from '../types/deep_dive';

export const LAB_DEEP_DIVES: Record<string, LabDeepDive> = {
  ...DEEP_DIVE_PART1,
  ...DEEP_DIVE_PART2,
  ...DEEP_DIVE_PART3,
};

export function getLabDeepDive(labId: string): LabDeepDive | undefined {
  return LAB_DEEP_DIVES[labId];
}
