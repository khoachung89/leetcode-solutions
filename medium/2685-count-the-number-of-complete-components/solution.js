/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countCompleteComponents = function (n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  }
  const vertices = new Array(n).fill(0);
  const edgeCount = new Array(n).fill(0);
  for (let v = 0; v < n; v++) vertices[find(v)]++;
  for (const [a] of edges) edgeCount[find(a)]++;
  // A component with v vertices is complete when it has v * (v - 1) / 2 edges.
  let count = 0;
  for (let r = 0; r < n; r++) {
    if (vertices[r] > 0 && edgeCount[r] === (vertices[r] * (vertices[r] - 1)) / 2) count++;
  }
  return count;
};

module.exports = { countCompleteComponents };
