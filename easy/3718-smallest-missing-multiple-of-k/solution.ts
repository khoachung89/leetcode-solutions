export function missingMultiple(nums: number[], k: number): number {
  const seen = new Set(nums);
  let m = k;
  while (seen.has(m)) m += k; // at most nums.length + 1 steps
  return m;
}
