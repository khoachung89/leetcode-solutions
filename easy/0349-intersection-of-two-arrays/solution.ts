export function intersection(nums1: number[], nums2: number[]): number[] {
  const seen = new Set(nums1);
  const ans: number[] = [];
  for (const x of nums2) {
    if (seen.has(x)) {
      ans.push(x);
      seen.delete(x); // report each common value only once
    }
  }
  return ans;
}
