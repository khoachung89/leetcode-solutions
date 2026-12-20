export function findFinalValue(nums: number[], original: number): number {
  const present = new Set<number>(nums);
  while (present.has(original)) original *= 2;
  return original;
}
