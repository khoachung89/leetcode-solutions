export function maximumsSplicedArray(nums1: number[], nums2: number[]): number {
  // largest sum of (b[i] - a[i]) over a subarray, or 0 for no swap (Kadane)
  const bestGain = (a: number[], b: number[]): number => {
    let best = 0;
    let cur = 0;
    for (let i = 0; i < a.length; i++) {
      cur = Math.max(0, cur + b[i] - a[i]);
      best = Math.max(best, cur);
    }
    return best;
  };
  const sum = (arr: number[]): number => arr.reduce((s, x) => s + x, 0);
  return Math.max(sum(nums1) + bestGain(nums1, nums2), sum(nums2) + bestGain(nums2, nums1));
}
