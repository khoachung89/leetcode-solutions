// A valid subarray runs from one occurrence of a value to the next occurrence of the
// same value, so a value with c occurrences gives c - 1 of them.
export function countSubarrays(nums: number[]): number {
  return nums.length - new Set(nums).size;
}
