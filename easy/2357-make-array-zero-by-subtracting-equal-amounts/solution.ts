export function minimumOperations(nums: number[]): number {
  // Each operation removes exactly one distinct positive value.
  const distinct = new Set<number>();
  for (const x of nums) if (x > 0) distinct.add(x);
  return distinct.size;
}
