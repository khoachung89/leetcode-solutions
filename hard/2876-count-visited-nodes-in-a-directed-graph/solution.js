/**
 * @param {number[]} edges
 * @return {number[]}
 */
var countVisitedNodes = function (edges) {
  const n = edges.length;
  const indeg = new Array(n).fill(0);
  for (const v of edges) indeg[v]++;
  // peel off the tree nodes (Kahn); what survives lies on cycles
  const order = [];
  for (let u = 0; u < n; u++) if (indeg[u] === 0) order.push(u);
  for (let i = 0; i < order.length; i++) {
    const v = edges[order[i]];
    if (--indeg[v] === 0) order.push(v);
  }
  const ans = new Array(n).fill(0);
  // every cycle node sees exactly its cycle
  for (let u = 0; u < n; u++) {
    if (indeg[u] > 0 && ans[u] === 0) {
      const cycle = [u];
      for (let v = edges[u]; v !== u; v = edges[v]) cycle.push(v);
      for (const c of cycle) ans[c] = cycle.length;
    }
  }
  // a tree node sees itself plus everything its successor sees
  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    ans[u] = ans[edges[u]] + 1;
  }
  return ans;
};

module.exports = { countVisitedNodes };
