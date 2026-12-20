export function distinctDifferenceArray(nums: number[]): number[] {
  const n = nums.length;
  const suffix = new Array<number>(n + 1).fill(0); // suffix[i] = distinct values in nums[i..]
  let seen = new Set<number>();
  for (let i = n - 1; i >= 0; i--) {
    seen.add(nums[i]);
    suffix[i] = seen.size;
  }
  seen = new Set<number>();
  const ans: number[] = [];
  for (let i = 0; i < n; i++) {
    seen.add(nums[i]);
    ans.push(seen.size - suffix[i + 1]);
  }
  return ans;
}
