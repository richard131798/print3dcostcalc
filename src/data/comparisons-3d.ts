import { COMPARISONS_PART1, type ComparisonPageData } from './comparisons-part1';
import { COMPARISONS_PART2 } from './comparisons-part2';

export type { ComparisonPageData, ComparisonSection, ComparisonFaq } from './comparisons-part1';

export const COMPARISONS_3D: ComparisonPageData[] = [
  ...COMPARISONS_PART1,
  ...COMPARISONS_PART2,
];

export const COMPARISON_MAP: Record<string, ComparisonPageData> = Object.fromEntries(
  COMPARISONS_3D.map((c) => [c.slug, c])
);
