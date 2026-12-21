function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function resilientSubarray(nums: number[], k: number): number {
  const n = nums.length;
  let best = 1;
  let i = 0;
  while (i < n) {
    const r = nums[i] % k;
    let j = i;
    while (j < n && nums[j] % k === r) j++;
    const m = j - i; // run of equal residues
    const step = k / gcd(r, k); // (L - 1) must be a multiple of step
    best = Math.max(best, 1 + Math.floor((m - 1) / step) * step);
    i = j;
  }
  return best;
}
