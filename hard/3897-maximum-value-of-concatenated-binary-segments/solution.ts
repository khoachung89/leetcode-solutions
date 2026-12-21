export function maxValue(nums1: number[], nums0: number[]): number {
  const MOD = 1000000007;
  const n = nums1.length;
  const order = Array.from({ length: n }, (_, i) => i);
  // all-ones segments first, then more ones first, then fewer zeros first
  order.sort((a, b) => {
    const za = nums0[a] > 0 ? 1 : 0, zb = nums0[b] > 0 ? 1 : 0;
    if (za !== zb) return za - zb;
    if (nums1[a] !== nums1[b]) return nums1[b] - nums1[a];
    return nums0[a] - nums0[b];
  });
  let value = 0;
  for (const i of order) {
    for (let j = 0; j < nums1[i]; j++) value = (value * 2 + 1) % MOD;
    for (let j = 0; j < nums0[i]; j++) value = (value * 2) % MOD;
  }
  return value;
}
