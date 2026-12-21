/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} threshold
 * @return {number}
 */
var minMaxWeight = function (n, edges, threshold) {
  // Reverse every edge: node 0 must reach every node in the reversed graph.
  const rev = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) rev[b].push([a, w]);

  const reachesAll = (limit) => {
    const seen = new Uint8Array(n);
    seen[0] = 1;
    let count = 1;
    const queue = [0];
    for (let h = 0; h < queue.length; h++) {
      for (const [v, w] of rev[queue[h]]) {
        if (w <= limit && !seen[v]) {
          seen[v] = 1;
          count++;
          queue.push(v);
        }
      }
    }
    return count === n;
  };

  const weights = [...new Set(edges.map((e) => e[2]))].sort((x, y) => x - y);
  let lo = 0, hi = weights.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (reachesAll(weights[mid])) {
      ans = weights[mid];
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
};

module.exports = { minMaxWeight };
