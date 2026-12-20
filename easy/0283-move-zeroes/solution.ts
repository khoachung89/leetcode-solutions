/**
 * Do not return anything, modify nums in-place instead.
 */
export function moveZeroes(nums: number[]): void {
  let write = 0; // nums[0..write) holds the non-zeros seen so far, in order
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
}
