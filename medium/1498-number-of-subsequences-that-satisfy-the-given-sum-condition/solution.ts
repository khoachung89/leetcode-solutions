export function numSubseq(nums: number[], target: number): number {
  const MOD = 1_000_000_007;
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  const pow2 = new Array<number>(n).fill(1);
  for (let i = 1; i < n; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
  let left = 0, right = n - 1, ans = 0;
  while (left <= right) {
    if (a[left] + a[right] <= target) {
      // a[left] is the minimum; any subset of (left, right] may join it.
      ans = (ans + pow2[right - left]) % MOD;
      left++;
    } else {
      right--;
    }
  }
  return ans;
}
