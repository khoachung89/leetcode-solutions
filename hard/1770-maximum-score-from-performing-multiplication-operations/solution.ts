export function maximumScore(nums: number[], multipliers: number[]): number {
  const n = nums.length, m = multipliers.length;
  let dp: number[] = new Array(m + 1).fill(0);
  for (let i = m - 1; i >= 0; i--) {
    const mult = multipliers[i];
    const nxt: number[] = new Array(i + 1);
    for (let left = 0; left <= i; left++) {
      const right = n - 1 - (i - left);
      nxt[left] = Math.max(mult * nums[left] + dp[left + 1], mult * nums[right] + dp[left]);
    }
    dp = nxt;
  }
  return dp[0];
}
