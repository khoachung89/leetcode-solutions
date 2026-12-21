/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countOfPeaks = function (nums, queries) {
  const n = nums.length;
  // Per node: good pairs inside, first and last peak (-1 if none); node range is implicit.
  const cnt = new Array(4 * n).fill(0);
  const fp = new Int32Array(4 * n).fill(-1);
  const lp = new Int32Array(4 * n).fill(-1);
  const isPeak = (i) => i > 0 && i < n - 1 && nums[i] > nums[i - 1] && nums[i] > nums[i + 1];

  // Count of good pairs crossing from [loA, hiA] (last peak lpA) into [loB, hiB] (first peak fpB):
  // a crossing pair is bad when no peak lies strictly between its ends.
  const cross = (loA, hiA, lpA, loB, hiB, fpB) => {
    const lenA = hiA - loA + 1, lenB = hiB - loB + 1;
    const badI = lpA >= 0 ? hiA - lpA + 1 : lenA;
    const badJ = fpB >= 0 ? fpB - loB + 1 : lenB;
    return lenA * lenB - badI * badJ;
  };
  const pull = (node, lo, mid, hi) => {
    const a = 2 * node, b = 2 * node + 1;
    cnt[node] = cnt[a] + cnt[b] + cross(lo, mid, lp[a], mid + 1, hi, fp[b]);
    fp[node] = fp[a] >= 0 ? fp[a] : fp[b];
    lp[node] = lp[b] >= 0 ? lp[b] : lp[a];
  };
  const setLeaf = (node, i) => {
    const p = isPeak(i) ? i : -1;
    cnt[node] = 0;
    fp[node] = p;
    lp[node] = p;
  };
  const build = (node, lo, hi) => {
    if (lo === hi) return setLeaf(node, lo);
    const mid = (lo + hi) >> 1;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
    pull(node, lo, mid, hi);
  };
  const update = (node, lo, hi, pos) => {
    if (lo === hi) return setLeaf(node, lo);
    const mid = (lo + hi) >> 1;
    if (pos <= mid) update(2 * node, lo, mid, pos);
    else update(2 * node + 1, mid + 1, hi, pos);
    pull(node, lo, mid, hi);
  };
  // Returns [count, firstPeak, lastPeak, lo, hi] of the part of [l, r] inside this node.
  const query = (node, lo, hi, l, r) => {
    if (l <= lo && hi <= r) return [cnt[node], fp[node], lp[node], lo, hi];
    const mid = (lo + hi) >> 1;
    if (r <= mid) return query(2 * node, lo, mid, l, r);
    if (l > mid) return query(2 * node + 1, mid + 1, hi, l, r);
    const A = query(2 * node, lo, mid, l, r);
    const B = query(2 * node + 1, mid + 1, hi, l, r);
    return [
      A[0] + B[0] + cross(A[3], A[4], A[2], B[3], B[4], B[1]),
      A[1] >= 0 ? A[1] : B[1],
      B[2] >= 0 ? B[2] : A[2],
      A[3],
      B[4],
    ];
  };

  build(1, 0, n - 1);
  const answer = [];
  for (const [t, x, y] of queries) {
    if (t === 1) {
      answer.push(query(1, 0, n - 1, x, y)[0]);
    } else {
      nums[x] = y;
      // Only the peak status of x - 1, x and x + 1 can change.
      for (let p = x - 1; p <= x + 1; p++) if (p >= 0 && p < n) update(1, 0, n - 1, p);
    }
  }
  return answer;
};

module.exports = { countOfPeaks };
