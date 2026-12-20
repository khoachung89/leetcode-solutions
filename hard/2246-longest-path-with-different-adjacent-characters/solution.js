/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
var longestPath = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let v = 1; v < n; v++) children[parent[v]].push(v);

  // BFS order: every node comes after its parent, so the reverse visits children first
  const order = [0];
  for (let i = 0; i < order.length; i++) for (const c of children[order[i]]) order.push(c);

  const top1 = new Array(n).fill(0); // longest valid downward chain hanging below u (in nodes)
  const top2 = new Array(n).fill(0); // second longest, from a different child
  let best = 1;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    const chain = 1 + top1[u];
    best = Math.max(best, 1 + top1[u] + top2[u]);
    const p = parent[u];
    if (p >= 0 && s[p] !== s[u]) {
      if (chain > top1[p]) { top2[p] = top1[p]; top1[p] = chain; }
      else if (chain > top2[p]) top2[p] = chain;
    }
  }
  return best;
};

module.exports = { longestPath };
