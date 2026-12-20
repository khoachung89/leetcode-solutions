export function arithmeticTriplets(nums: number[], diff: number): number {
  const seen = new Set<number>();
  let count = 0;
  for (const x of nums) { // nums is strictly increasing
    if (seen.has(x - diff) && seen.has(x - 2 * diff)) count++;
    seen.add(x);
  }
  return count;
}
