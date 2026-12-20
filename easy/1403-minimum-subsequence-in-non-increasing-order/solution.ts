export function minSubsequence(nums: number[]): number[] {
  const sorted = [...nums].sort((a, b) => b - a);
  const total = nums.reduce((s, x) => s + x, 0);
  let taken = 0;
  const result: number[] = [];
  for (const x of sorted) {
    result.push(x);
    taken += x;
    if (taken > total - taken) break;
  }
  return result;
}
