export function rangeWeightedSum(nums: number[], queries: number[][]): number[] {
  const n = nums.length;
  const plain: number[] = new Array(n + 1).fill(0); // Fenwick tree of nums[i]
  const weighted: number[] = new Array(n + 1).fill(0); // Fenwick tree of i * nums[i]
  const add = (tree: number[], i: number, delta: number): void => {
    for (i++; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (tree: number[], i: number): number => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const a = nums.slice();
  for (let i = 0; i < n; i++) {
    add(plain, i, a[i]);
    add(weighted, i, i * a[i]);
  }
  const ans: number[] = [];
  for (const [t, x, y] of queries) {
    if (t === 1) {
      const delta = y - a[x];
      a[x] = y;
      add(plain, x, delta);
      add(weighted, x, x * delta);
    } else {
      const s = prefix(plain, y + 1) - prefix(plain, x);
      const w = prefix(weighted, y + 1) - prefix(weighted, x);
      // sum of (i - l + 1) * a[i] = sum of i * a[i] - (l - 1) * sum of a[i]
      ans.push(w - (x - 1) * s);
    }
  }
  return ans;
}
