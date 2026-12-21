export function findIntersectionValues(nums1: number[], nums2: number[]): number[] {
  const s1 = new Set(nums1);
  const s2 = new Set(nums2);
  let a = 0, b = 0;
  for (const x of nums1) if (s2.has(x)) a++;
  for (const x of nums2) if (s1.has(x)) b++;
  return [a, b];
}
