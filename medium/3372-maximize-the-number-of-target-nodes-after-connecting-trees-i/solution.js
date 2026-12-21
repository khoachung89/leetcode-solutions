function within(edges, limit) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const res = new Array(n).fill(0);
  if (limit < 0) return res;
  const dist = new Array(n);
  const queue = new Array(n);
  for (let s = 0; s < n; s++) {
    dist.fill(-1);
    dist[s] = 0;
    let head = 0;
    let tail = 0;
    queue[tail++] = s;
    while (head < tail) {
      const u = queue[head++];
      if (dist[u] === limit) continue;
      for (const v of adj[u]) {
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          queue[tail++] = v;
        }
      }
    }
    res[s] = tail; // every node pushed is within the limit
  }
  return res;
}

/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @param {number} k
 * @return {number[]}
 */
var maxTargetNodes = function (edges1, edges2, k) {
  const first = within(edges1, k);
  const best2 = Math.max(...within(edges2, k - 1));
  return first.map((c) => c + best2);
};

module.exports = { maxTargetNodes };
