export function scoreDifference(nums: number[]): number {
  let firstActive = true, diff = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 1) firstActive = !firstActive;
    if (i % 6 === 5) firstActive = !firstActive;
    diff += firstActive ? nums[i] : -nums[i];
  }
  return diff;
}
