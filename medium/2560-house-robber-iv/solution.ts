export function minCapability(nums: number[], k: number): number {
  const can = (cap: number): boolean => {
    // Greedy: take every affordable house as early as possible, skipping its neighbour.
    let taken = 0;
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] <= cap) {
        if (++taken >= k) return true;
        i++;
      }
    }
    return false;
  };
  let lo = nums.reduce((a, b) => Math.min(a, b));
  let hi = nums.reduce((a, b) => Math.max(a, b));
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (can(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
