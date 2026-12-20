export function isGood(nums: number[]): boolean {
  const n = nums.length - 1; // the only candidate for the largest value
  if (n < 1) return false;
  const cnt = new Array<number>(n + 1).fill(0);
  for (const x of nums) {
    if (x < 1 || x > n) return false;
    cnt[x]++;
  }
  for (let v = 1; v < n; v++) if (cnt[v] !== 1) return false;
  return cnt[n] === 2;
}
