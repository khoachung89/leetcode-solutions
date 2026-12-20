/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var lengthOfLIS = function (nums, k) {
  let top = 0;
  for (const v of nums) top = Math.max(top, v);
  let size = 1;
  while (size <= top) size *= 2;
  const tree = new Int32Array(2 * size); // tree[size + v] = best length ending with value v

  const query = (lo, hi) => {
    let res = 0;
    lo += size;
    hi += size + 1;
    while (lo < hi) {
      if (lo & 1) res = Math.max(res, tree[lo++]);
      if (hi & 1) res = Math.max(res, tree[--hi]);
      lo >>= 1;
      hi >>= 1;
    }
    return res;
  };

  let best = 0;
  for (const v of nums) {
    const cur = query(Math.max(0, v - k), v - 1) + 1;
    best = Math.max(best, cur);
    let i = size + v;
    if (tree[i] < cur) {
      tree[i] = cur;
      for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.max(tree[2 * i], tree[2 * i + 1]);
    }
  }
  return best;
};

module.exports = { lengthOfLIS };
