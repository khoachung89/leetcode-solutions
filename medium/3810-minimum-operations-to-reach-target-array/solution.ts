export function minOperations(nums: number[], target: number[]): number {
  const wrong = new Set<number>();
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== target[i]) wrong.add(nums[i]);
  }
  return wrong.size;
}
