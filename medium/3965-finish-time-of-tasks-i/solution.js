/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} baseTime
 * @return {number}
 */
var finishTime = function (n, edges, baseTime) {
  const children = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) children[u].push(v);
  const order = [0];
  for (let h = 0; h < order.length; h++) for (const c of children[order[h]]) order.push(c); // BFS
  const finish = new Array(n).fill(0);
  for (let h = n - 1; h >= 0; h--) { // children before parents
    const u = order[h];
    if (children[u].length === 0) { finish[u] = baseTime[u]; continue; }
    let lo = Infinity, hi = -Infinity;
    for (const c of children[u]) { lo = Math.min(lo, finish[c]); hi = Math.max(hi, finish[c]); }
    finish[u] = hi + (hi - lo) + baseTime[u];
  }
  return finish[0];
};

module.exports = { finishTime };
