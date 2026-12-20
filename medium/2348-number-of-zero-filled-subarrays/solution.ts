export function zeroFilledSubarray(nums: number[]): number {
  let total = 0, run = 0;
  for (const x of nums) {
    run = x === 0 ? run + 1 : 0;
    total += run; // zero subarrays that end here
  }
  return total;
}
