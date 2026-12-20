export function combinationSum4(nums: number[], target: number): number {
  // ways[t]: number of ordered sequences of nums that add up to t.
  // Intermediate counts may exceed 2^53, so add modulo 2^32 (| 0):
  // the final answer fits in a 32-bit int, so it comes out exact.
  const ways: number[] = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (let t = 1; t <= target; t++) {
    for (const x of nums) {
      if (x <= t) ways[t] = (ways[t] + ways[t - x]) | 0; // sequences whose last element is x
    }
  }
  return ways[target];
}
