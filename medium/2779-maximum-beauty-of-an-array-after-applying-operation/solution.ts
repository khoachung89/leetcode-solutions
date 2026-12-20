export function maximumBeauty(nums: number[], k: number): number {
  const values = [...nums].sort((a, b) => a - b);
  let best = 0, left = 0;
  for (let right = 0; right < values.length; right++) {
    // two values can meet iff they differ by at most 2k
    while (values[right] - values[left] > 2 * k) left++;
    best = Math.max(best, right - left + 1);
  }
  return best;
}
