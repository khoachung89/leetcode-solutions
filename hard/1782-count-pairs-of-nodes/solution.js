/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} queries
 * @return {number[]}
 */
var countPairs = function (n, edges, queries) {
  const deg = new Array(n + 1).fill(0);
  const shared = new Map(); // key u * (n + 1) + v with u < v -> parallel edges
  for (const [a, b] of edges) {
    deg[a]++;
    deg[b]++;
    const u = Math.min(a, b), v = Math.max(a, b);
    const key = u * (n + 1) + v;
    shared.set(key, (shared.get(key) || 0) + 1);
  }
  const sortedDeg = deg.slice(1).sort((x, y) => x - y);

  const ans = [];
  for (const q of queries) {
    // Pairs whose degree sum exceeds q (two pointers on sorted degrees).
    let total = 0;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      if (sortedDeg[lo] + sortedDeg[hi] > q) {
        total += hi - lo; // every lo' in [lo, hi) pairs with hi
        hi--;
      } else {
        lo++;
      }
    }
    // Connected pairs counted their shared edges twice: fix those that drop to <= q.
    for (const [key, c] of shared) {
      const u = Math.floor(key / (n + 1)), v = key % (n + 1);
      const s = deg[u] + deg[v];
      if (s > q && s - c <= q) total--;
    }
    ans.push(total);
  }
  return ans;
};

module.exports = { countPairs };
