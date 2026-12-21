export function maxAlternatingSum(nums: number[], k: number): number {
  const n = nums.length;
  let top = 0;
  for (const v of nums) top = Math.max(top, v);
  // Fenwick trees for prefix maximum, indexed by value:
  // lowTree at value v holds the best "down" sum ending with value v,
  // highTree at index top + 1 - v holds the best "up" sum ending with value v.
  const lowTree: number[] = new Array(top + 1).fill(0);
  const highTree: number[] = new Array(top + 1).fill(0);
  const update = (tree: number[], i: number, val: number): void => {
    for (; i <= top; i += i & -i) if (tree[i] < val) tree[i] = val;
  };
  const query = (tree: number[], i: number): number => {
    let best = 0;
    for (; i > 0; i -= i & -i) if (tree[i] > best) best = tree[i];
    return best;
  };
  const up: number[] = new Array(n).fill(0); // last step rising (or a single element)
  const down: number[] = new Array(n).fill(0); // last step falling (or a single element)
  let best = 0;
  for (let i = 0; i < n; i++) {
    const j = i - k; // index j becomes usable as a predecessor once i - j >= k
    if (j >= 0) {
      update(lowTree, nums[j], down[j]);
      update(highTree, top + 1 - nums[j], up[j]);
    }
    const v = nums[i];
    up[i] = v + query(lowTree, v - 1); // predecessor value < v
    down[i] = v + query(highTree, top - v); // predecessor value > v
    best = Math.max(best, up[i], down[i]);
  }
  return best;
}
