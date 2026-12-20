/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findMinHeightTrees = function (n, edges) {
  if (n <= 2) return Array.from({ length: n }, (_, i) => i);
  const adj = Array.from({ length: n }, () => []);
  const degree = new Array(n).fill(0);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
    degree[a]++;
    degree[b]++;
  }

  // Peel the tree layer by layer from its leaves; the last 1 or 2 nodes are the centres.
  let leaves = [];
  for (let v = 0; v < n; v++) if (degree[v] === 1) leaves.push(v);
  let remaining = n;
  while (remaining > 2) {
    remaining -= leaves.length;
    const nextLeaves = [];
    for (const leaf of leaves) {
      for (const nb of adj[leaf]) {
        if (--degree[nb] === 1) nextLeaves.push(nb);
      }
    }
    leaves = nextLeaves;
  }
  return leaves;
};

module.exports = { findMinHeightTrees };
