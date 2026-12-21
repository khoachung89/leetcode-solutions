export function countSubarrays(nums: number[], minK: number, maxK: number): number {
  // a run of L in-range values ending at i adds L subarrays that end at i
  let total = 0;
  let run = 0;
  for (const x of nums) {
    if (x >= minK && x <= maxK) {
      run++;
      total += run;
    } else run = 0;
  }
  return total;
}
