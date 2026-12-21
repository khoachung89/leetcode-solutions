export function subarraySum(nums: number[]): number {
  const prefix: number[] = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    const start = Math.max(0, i - nums[i]);
    total += prefix[i + 1] - prefix[start];
  }
  return total;
}
