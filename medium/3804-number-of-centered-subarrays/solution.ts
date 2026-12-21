export function centeredSubarrays(nums: number[]): number {
  const n = nums.length;
  let count = 0;
  for (let i = 0; i < n; i++) {
    const values = new Set<number>();
    let total = 0;
    for (let j = i; j < n; j++) {
      values.add(nums[j]);
      total += nums[j];
      if (values.has(total)) count++;
    }
  }
  return count;
}
