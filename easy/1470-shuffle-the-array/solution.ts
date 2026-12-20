export function shuffle(nums: number[], n: number): number[] {
  // Interleave the first half (x's) with the second half (y's).
  const result = new Array<number>(2 * n);
  for (let i = 0; i < n; i++) {
    result[2 * i] = nums[i];
    result[2 * i + 1] = nums[i + n];
  }
  return result;
}
