export function isZeroArray(nums: number[], queries: number[][]): boolean {
  const n = nums.length;
  const diff: number[] = new Array(n + 1).fill(0);
  for (const [l, r] of queries) {
    diff[l]++;
    diff[r + 1]--;
  }
  let cover = 0;
  for (let i = 0; i < n; i++) {
    cover += diff[i]; // how many queries contain index i
    if (cover < nums[i]) return false;
  }
  return true;
}
