export function minOperations(nums1: number[], nums2: number[], k: number): number {
  const n = nums1.length;
  if (k === 0) {
    for (let i = 0; i < n; i++) if (nums1[i] !== nums2[i]) return -1;
    return 0;
  }
  let up = 0;
  let down = 0; // total amount to add / to remove
  for (let i = 0; i < n; i++) {
    const d = nums1[i] - nums2[i];
    if (d % k !== 0) return -1;
    if (d > 0) down += d;
    else up -= d;
  }
  // every operation moves k from one index to another
  return up === down ? down / k : -1;
}
