/**
 * Do not return anything, modify nums1 in-place instead.
 */
export function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1;
  let j = n - 1;
  // Fill nums1 from the back, always taking the larger of the two tails.
  for (let write = m + n - 1; write >= 0 && j >= 0; write--) {
    if (i >= 0 && nums1[i] > nums2[j]) nums1[write] = nums1[i--];
    else nums1[write] = nums2[j--];
  }
}
