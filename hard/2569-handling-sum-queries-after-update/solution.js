/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var handleQuery = function (nums1, nums2, queries) {
  const n = nums1.length;
  const ones = new Int32Array(4 * n); // number of 1s in each segment
  const flip = new Uint8Array(4 * n); // pending flip for the children

  const build = (node, lo, hi) => {
    if (lo === hi) {
      ones[node] = nums1[lo];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
    ones[node] = ones[2 * node] + ones[2 * node + 1];
  };

  const apply = (node, lo, hi) => {
    ones[node] = hi - lo + 1 - ones[node];
    flip[node] ^= 1;
  };

  const update = (node, lo, hi, l, r) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      apply(node, lo, hi);
      return;
    }
    const mid = (lo + hi) >> 1;
    if (flip[node]) {
      apply(2 * node, lo, mid);
      apply(2 * node + 1, mid + 1, hi);
      flip[node] = 0;
    }
    update(2 * node, lo, mid, l, r);
    update(2 * node + 1, mid + 1, hi, l, r);
    ones[node] = ones[2 * node] + ones[2 * node + 1];
  };

  build(1, 0, n - 1);
  let total = 0;
  for (const x of nums2) total += x;
  const answer = [];
  for (const [t, a, b] of queries) {
    if (t === 1) update(1, 0, n - 1, a, b);
    else if (t === 2) total += a * ones[1];
    else answer.push(total);
  }
  return answer;
};

module.exports = { handleQuery };
