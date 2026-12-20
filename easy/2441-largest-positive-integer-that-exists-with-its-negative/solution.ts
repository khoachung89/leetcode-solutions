export function findMaxK(nums: number[]): number {
  const seen = new Set<number>(nums);
  let best = -1;
  for (const x of nums) {
    if (x > best && seen.has(-x)) best = x;
  }
  return best;
}
