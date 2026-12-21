/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} query
 * @return {number[]}
 */
var minimumCost = function (n, edges, query) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [u, v] of edges) parent[find(u)] = find(v);

  const compAnd = new Array(n).fill(-1); // -1 = all bits set
  for (const [u, , w] of edges) {
    const r = find(u);
    compAnd[r] &= w;
  }

  return query.map(([s, t]) => {
    if (s === t) return 0;
    const rs = find(s);
    return rs === find(t) ? compAnd[rs] : -1;
  });
};

module.exports = { minimumCost };
