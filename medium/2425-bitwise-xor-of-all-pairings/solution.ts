export function xorAllNums(nums1: number[], nums2: number[]): number {
  // Each nums1[i] appears nums2.length times, each nums2[j] nums1.length times;
  // an even count cancels out under XOR.
  let result = 0;
  if (nums2.length % 2 === 1) for (const x of nums1) result ^= x;
  if (nums1.length % 2 === 1) for (const y of nums2) result ^= y;
  return result;
}
