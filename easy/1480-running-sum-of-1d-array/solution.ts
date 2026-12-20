export function runningSum(nums: number[]): number[] {
  const ans = nums.slice();
  for (let i = 1; i < ans.length; i++) {
    ans[i] += ans[i - 1]; // ans[i - 1] already holds the sum of everything before i
  }
  return ans;
}
