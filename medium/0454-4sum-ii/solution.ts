export function fourSumCount(nums1: number[], nums2: number[], nums3: number[], nums4: number[]): number {
  // Count every sum a + b from the first two arrays.
  const pairSums = new Map<number, number>();
  for (const a of nums1) {
    for (const b of nums2) pairSums.set(a + b, (pairSums.get(a + b) ?? 0) + 1);
  }
  // Each c + d needs the partner sum -(c + d) from the first half.
  let total = 0;
  for (const c of nums3) {
    for (const d of nums4) total += pairSums.get(-(c + d)) ?? 0;
  }
  return total;
}
