export function goodTriplets(nums1: number[], nums2: number[]): number {
  const n = nums1.length;
  const pos2: number[] = new Array(n);
  for (let i = 0; i < n; i++) pos2[nums2[i]] = i;
  const tree: number[] = new Array(n + 1).fill(0); // Fenwick tree over positions in nums2
  const add = (i: number): void => {
    for (i++; i <= n; i += i & -i) tree[i]++;
  };
  const prefix = (i: number): number => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  let total = 0;
  for (let j = 0; j < n; j++) {
    const p = pos2[nums1[j]];
    const left = prefix(p);
    const right = n - 1 - p - (j - left);
    total += left * right;
    add(p);
  }
  return total;
}
