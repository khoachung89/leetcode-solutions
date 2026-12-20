export function pivotArray(nums: number[], pivot: number): number[] {
  const n = nums.length;
  const result: number[] = new Array(n).fill(pivot); // the middle block is all pivot
  let lo = 0, hi = n - 1;
  // Smaller values fill from the front reading left to right;
  // larger values fill from the back reading right to left. Both keep order.
  for (let i = 0; i < n; i++) {
    if (nums[i] < pivot) result[lo++] = nums[i];
    const j = n - 1 - i;
    if (nums[j] > pivot) result[hi--] = nums[j];
  }
  return result;
}
