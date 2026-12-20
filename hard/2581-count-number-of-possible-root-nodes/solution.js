/**
 * @param {number[][]} edges
 * @param {number[][]} guesses
 * @param {number} k
 * @return {number}
 */
var rootCount = function (edges, guesses, k) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const key = (u, v) => u * n + v;
  const guessed = new Set(guesses.map(([u, v]) => key(u, v))); // (parent, child) pairs Bob claims

  // Pass 1: root the tree at 0, get a parent array and a top-down order,
  // and count the guesses that are correct for root 0.
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [0];
  seen[0] = true;
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const correct = new Array(n).fill(0);
  for (let i = 1; i < n; i++) if (guessed.has(key(parent[order[i]], order[i]))) correct[0]++;

  // Pass 2 (rerooting): moving the root across edge u-v flips only that edge.
  let answer = 0;
  for (const v of order) {
    if (v !== 0) {
      const u = parent[v];
      correct[v] = correct[u] - (guessed.has(key(u, v)) ? 1 : 0) + (guessed.has(key(v, u)) ? 1 : 0);
    }
    if (correct[v] >= k) answer++;
  }
  return answer;
};

module.exports = { rootCount };
