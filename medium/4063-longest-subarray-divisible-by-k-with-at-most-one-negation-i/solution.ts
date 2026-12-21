export function longestSubarray(nums: number[], k: number): number {
  const n = nums.length;
  const mod = (x: number): number => ((x % k) + k) % k;
  let best = 0;
  for (let left = 0; left < n; left++) {
    let total = 0;
    const doubled = new Set<number>(); // residues of 2 * x inside the window
    for (let right = left; right < n; right++) {
      total += nums[right];
      doubled.add(mod(2 * nums[right]));
      const r = mod(total);
      if (r === 0 || doubled.has(r)) best = Math.max(best, right - left + 1);
    }
  }
  return best;
}
