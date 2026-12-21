/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minInversionCount = function (nums, k) {
  // compress values to ranks 1..m for a Fenwick tree
  const sorted = [...new Set(nums)].sort((x, y) => x - y);
  const rank = new Map(sorted.map((v, i) => [v, i + 1]));
  const a = nums.map((v) => rank.get(v));
  const m = sorted.length;
  const tree = new Array(m + 1).fill(0);
  const update = (i, delta) => {
    for (; i <= m; i += i & -i) tree[i] += delta;
  };
  const query = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  let inv = 0;
  for (let j = 0; j < k; j++) {
    inv += j - query(a[j]); // earlier values greater than a[j]
    update(a[j], 1);
  }
  let best = inv;
  for (let j = k; j < a.length; j++) {
    const out = a[j - k];
    update(out, -1);
    inv -= query(out - 1); // pairs (out, smaller later value) disappear
    inv += k - 1 - query(a[j]); // pairs (greater earlier value, new value) appear
    update(a[j], 1);
    best = Math.min(best, inv);
  }
  return best;
};

module.exports = { minInversionCount };
