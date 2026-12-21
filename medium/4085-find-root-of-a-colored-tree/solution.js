/**
 * @param {number[][]} edges
 * @param {string} colors
 * @return {number}
 */
function findColoredRoot(edges, colors) {
  const n = colors.length;
  const order = { R: 0, B: 1, W: 2 }; // the cycle R -> B -> W -> R
  const indeg = new Array(n).fill(0);
  const deg = new Array(n).fill(0);
  for (const [u, v] of edges) {
    const cu = order[colors[u]];
    const cv = order[colors[v]];
    deg[u]++;
    deg[v]++;
    if (cu === cv) return -1; // parent and child must differ
    // the edge points from parent to child: the child has the next colour
    if ((cu + 1) % 3 === cv) indeg[v]++;
    else indeg[u]++;
  }
  let root = -1;
  for (let i = 0; i < n; i++) {
    if (indeg[i] > 1) return -1;
    if (indeg[i] === 0) {
      if (root !== -1) return -1;
      root = i;
    }
  }
  if (root === -1) return -1;
  // the root's children are all its neighbours
  return deg[root] <= 2 ? root : -1;
}

module.exports = { findColoredRoot };
