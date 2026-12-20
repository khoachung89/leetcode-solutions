/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var countSubgraphsForEachDiameter = function (n, edges) {
  const INF = n; // longer than any path in a tree of n nodes
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );
  for (const [u, v] of edges) dist[u - 1][v - 1] = dist[v - 1][u - 1] = 1;
  // Floyd-Warshall: n <= 15, so all-pairs distances are cheap.
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];

  const ans = new Array(n - 1).fill(0);
  for (let mask = 1; mask < 1 << n; mask++) {
    const nodes = [];
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) nodes.push(i);
    if (nodes.length < 2) continue;
    // Inside a tree, k nodes with k - 1 edges among them are always connected.
    let inner = 0;
    for (const [u, v] of edges) if ((mask >> (u - 1)) & 1 && (mask >> (v - 1)) & 1) inner++;
    if (inner !== nodes.length - 1) continue;
    // Paths in a tree are unique, so tree distance = distance inside the subtree.
    let diameter = 0;
    for (const a of nodes) for (const b of nodes) diameter = Math.max(diameter, dist[a][b]);
    ans[diameter - 1]++;
  }
  return ans;
};

module.exports = { countSubgraphsForEachDiameter };
