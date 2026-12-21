/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPartitionFactor = function (points) {
  const n = points.length;
  if (n === 2) return 0; // two single-point groups have no pair inside a group
  const dist = points.map((p) => points.map((q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1])));
  const set = new Set();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) set.add(dist[i][j]);
  const cands = [...set].sort((a, b) => a - b);

  // can the points be 2-coloured so that every pair closer than d gets different colours?
  const bipartite = (d) => {
    const color = new Array(n).fill(-1);
    for (let s = 0; s < n; s++) {
      if (color[s] !== -1) continue;
      color[s] = 0;
      const stack = [s];
      while (stack.length) {
        const u = stack.pop();
        const row = dist[u];
        for (let v = 0; v < n; v++) {
          if (v === u || row[v] >= d) continue;
          if (color[v] === -1) {
            color[v] = color[u] ^ 1;
            stack.push(v);
          } else if (color[v] === color[u]) return false;
        }
      }
    }
    return true;
  };

  let lo = 0, hi = cands.length - 1; // cands[0] is always feasible (no edges)
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (bipartite(cands[mid])) lo = mid;
    else hi = mid - 1;
  }
  return cands[lo];
};

module.exports = { maxPartitionFactor };
