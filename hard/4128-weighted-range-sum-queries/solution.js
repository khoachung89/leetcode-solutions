/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var rangeWeightedSum = function (nums, queries) {
  const n = nums.length;
  const plain = new Array(n + 1).fill(0); // Fenwick tree of nums[i]
  const weighted = new Array(n + 1).fill(0); // Fenwick tree of i * nums[i]
  const add = (tree, i, delta) => {
    for (i++; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (tree, i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const a = nums.slice();
  for (let i = 0; i < n; i++) {
    add(plain, i, a[i]);
    add(weighted, i, i * a[i]);
  }
  const ans = [];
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
};

module.exports = { rangeWeightedSum };
