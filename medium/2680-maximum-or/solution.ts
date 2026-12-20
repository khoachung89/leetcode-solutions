export function maximumOr(nums: number[], k: number): number {
  // Shifted values exceed 32 bits, so the bitwise work uses BigInt.
  const n = nums.length;
  const big = nums.map((x) => BigInt(x));
  const shift = BigInt(k);
  const suffix: bigint[] = new Array(n + 1).fill(0n); // suffix[i] = OR of nums[i:]
  for (let i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] | big[i];
  let best = 0n;
  let prefix = 0n; // OR of nums[:i]
  for (let i = 0; i < n; i++) {
    // Spend all k doublings on nums[i].
    const v = prefix | (big[i] << shift) | suffix[i + 1];
    if (v > best) best = v;
    prefix |= big[i];
  }
  return Number(best);
}
