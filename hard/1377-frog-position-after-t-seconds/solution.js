/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} t
 * @param {number} target
 * @return {number}
 */
var frogPosition = function (n, edges, t, target) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // BFS from vertex 1 records each vertex's depth and the probability of reaching it.
  const prob = new Array(n + 1).fill(0);
  const depth = new Array(n + 1).fill(-1);
  prob[1] = 1;
  depth[1] = 0;
  const queue = [1];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    const kids = adj[u].filter((v) => depth[v] === -1);
    for (const v of kids) {
      depth[v] = depth[u] + 1;
      prob[v] = prob[u] / kids.length;
      queue.push(v);
    }
  }
  const d = depth[target];
  if (d > t) return 0;
  if (d === t) return prob[target];
  // Arrived early: the frog stays only if it has nowhere new to jump.
  const hasChild = adj[target].some((v) => depth[v] > d);
  return hasChild ? 0 : prob[target];
};

module.exports = { frogPosition };
