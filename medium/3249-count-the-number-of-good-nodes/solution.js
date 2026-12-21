/**
 * @param {number[][]} edges
 * @return {number}
 */
var countGoodNodes = function (edges) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Array(n).fill(-1);
  parent[0] = 0;
  const order = [];
  const stack = [0];
  while (stack.length) {
    const u = stack.pop();
    order.push(u);
    for (const v of adj[u]) {
      if (parent[v] === -1) {
        parent[v] = u;
        stack.push(v);
      }
    }
  }
  parent[0] = -1;

  const size = new Array(n).fill(1);
  const childSize = new Array(n).fill(0); // size of the first child seen (0 = none yet)
  const good = new Array(n).fill(true);
  for (let k = n - 1; k >= 0; k--) {
    const u = order[k], p = parent[u];
    if (p < 0) continue;
    size[p] += size[u];
    if (childSize[p] === 0) childSize[p] = size[u];
    else if (childSize[p] !== size[u]) good[p] = false;
  }
  return good.filter(Boolean).length;
};

module.exports = { countGoodNodes };
