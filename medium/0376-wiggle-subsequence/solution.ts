export function wiggleMaxLength(nums: number[]): number {
  // up: longest wiggle ending with a rise; down: ending with a fall.
  let up = 1;
  let down = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) up = down + 1;
    else if (nums[i] < nums[i - 1]) down = up + 1;
  }
  return Math.max(up, down);
}
