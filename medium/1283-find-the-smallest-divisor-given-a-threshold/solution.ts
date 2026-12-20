export function smallestDivisor(nums: number[], threshold: number): number {
  // sum of ceil(x / d), written with integer arithmetic
  const total = (d: number): number => {
    let s = 0;
    for (const x of nums) s += Math.floor((x + d - 1) / d);
    return s;
  };

  let lo = 1;
  let hi = nums.reduce((a, b) => Math.max(a, b)); // d = max(nums) gives nums.length <= threshold
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (total(mid) <= threshold) hi = mid; // mid works; a smaller one might too
    else lo = mid + 1; // mid is too small
  }
  return lo;
}
