import { CONCEPT_POSTERS_PART1 } from './concept_posters_part1';
import { CONCEPT_POSTERS_PART2 } from './concept_posters_part2';
import { CONCEPT_POSTERS_PART3 } from './concept_posters_part3';
import type { LabConceptPoster } from '../types/concept_poster';

export const LAB_CONCEPT_POSTERS: Record<string, LabConceptPoster> = {
  ...CONCEPT_POSTERS_PART1,
  ...CONCEPT_POSTERS_PART2,
  ...CONCEPT_POSTERS_PART3,
};

export function getLabConceptPoster(labId: string): LabConceptPoster | undefined {
  return LAB_CONCEPT_POSTERS[labId];
}
