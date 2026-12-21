export function addedInteger(nums1: number[], nums2: number[]): number {
  // adding x shifts every value, so it shifts the minimum too
  return Math.min(...nums2) - Math.min(...nums1);
}
