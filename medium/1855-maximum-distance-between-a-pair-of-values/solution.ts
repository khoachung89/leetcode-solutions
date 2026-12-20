export function maxDistance(nums1: number[], nums2: number[]): number {
  let i = 0, j = 0, best = 0;
  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] > nums2[j]) {
      i++; // nums2 only gets smaller to the right: give up on this i
    } else {
      best = Math.max(best, j - i);
      j++; // valid pair: try to stretch it further
    }
  }
  return best;
}
