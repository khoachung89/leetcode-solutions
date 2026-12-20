export function findSubarrays(nums: number[]): boolean {
  const seen = new Set<number>(); // sums of length-2 windows already met
  for (let i = 1; i < nums.length; i++) {
    const s = nums[i - 1] + nums[i];
    if (seen.has(s)) return true;
    seen.add(s);
  }
  return false;
}
