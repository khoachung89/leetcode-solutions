export function maximizeSum(nums: number[], k: number): number {
  const m = Math.max(...nums);
  // picks are m, m + 1, ..., m + k - 1
  return m * k + (k * (k - 1)) / 2;
}
