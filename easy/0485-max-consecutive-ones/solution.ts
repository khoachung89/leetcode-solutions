export function findMaxConsecutiveOnes(nums: number[]): number {
  let best = 0;
  let run = 0;
  for (const x of nums) {
    run = x === 1 ? run + 1 : 0; // extend the run or reset it
    best = Math.max(best, run);
  }
  return best;
}
