export function twoOutOfThree(nums1: number[], nums2: number[], nums3: number[]): number[] {
  const mask = new Map<number, number>(); // value -> bitmask of the arrays that contain it
  [nums1, nums2, nums3].forEach((arr, bit) => {
    for (const v of arr) mask.set(v, (mask.get(v) ?? 0) | (1 << bit));
  });
  const result: number[] = [];
  for (const [v, m] of mask) {
    // m has at least two bits set exactly when m is not 0 and not a power of two.
    if ((m & (m - 1)) !== 0) result.push(v);
  }
  return result;
}
