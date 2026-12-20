/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {boolean[]} hasApple
 * @return {number}
 */
var minTime = function (n, edges, hasApple) {
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  // Order the vertices from the root (edges may point either way), remembering parents.
  const parent = new Array(n).fill(-1);
  const seen = new Array(n).fill(false);
  const order = [0];
  seen[0] = true;
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const w of adj[v]) {
      if (!seen[w]) {
        seen[w] = true;
        parent[w] = v;
        order.push(w);
      }
    }
  }
  // need[v]: the subtree of v holds an apple, so the edge above v is walked twice.
  const need = hasApple.slice();
  let total = 0;
  for (let i = order.length - 1; i > 0; i--) {
    const v = order[i];
    if (need[v]) {
      total += 2;
      need[parent[v]] = true;
    }
  }
  return total;
};

module.exports = { minTime };
