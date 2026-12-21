// lexicographic comparison of two sorted index lists (a proper prefix is smaller)
const lexLess = (a, b) => {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] < b[i];
  }
  return a.length < b.length;
};

// more weight wins, then the lexicographically smaller index list
const better = (a, b) => a.w > b.w || (a.w === b.w && lexLess(a.ids, b.ids));

/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
var maximumWeight = function (intervals) {
  const n = intervals.length;
  const order = [...Array(n).keys()].sort((a, b) => intervals[a][0] - intervals[b][0]);
  const starts = order.map((i) => intervals[i][0]);
  // nxt[t]: first position (in start order) whose interval starts after interval t ends
  const nxt = order.map((i) => {
    const end = intervals[i][1];
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= end) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  });
  // dp[t][c]: best choice of at most c intervals among positions t..n-1
  const empty = { w: 0, ids: [] };
  const dp = Array.from({ length: n + 1 }, () => new Array(5).fill(empty));
  for (let t = n - 1; t >= 0; t--) {
    const idx = order[t];
    const w = intervals[idx][2];
    for (let c = 1; c <= 4; c++) {
      const skip = dp[t + 1][c];
      const rest = dp[nxt[t]][c - 1];
      const take = { w: rest.w + w, ids: [...rest.ids, idx].sort((a, b) => a - b) };
      dp[t][c] = better(take, skip) ? take : skip;
    }
  }
  return dp[0][4].ids;
};

module.exports = { maximumWeight };
