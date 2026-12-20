export function maxFrequency(nums: number[], k: number): number {
  const sorted = [...nums].sort((a, b) => a - b);
  let left = 0;
  let windowSum = 0;
  let best = 0;
  for (let right = 0; right < sorted.length; right++) {
    const target = sorted[right];
    windowSum += target;
    // cost to raise every value in the window to `target`
    while (target * (right - left + 1) - windowSum > k) {
      windowSum -= sorted[left++];
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
