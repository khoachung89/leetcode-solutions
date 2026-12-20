/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
  const parent = Array.from({ length: edges.length + 1 }, (_, i) => i); // nodes are 1..n
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  for (const [u, v] of edges) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) return [u, v]; // u and v were already connected: this edge closes the cycle
    parent[ru] = rv;
  }
  return [];
};

module.exports = { findRedundantConnection };
