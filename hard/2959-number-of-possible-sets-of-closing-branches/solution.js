/**
 * @param {number} n
 * @param {number} maxDistance
 * @param {number[][]} roads
 * @return {number}
 */
var numberOfSets = function (n, maxDistance, roads) {
  const INF = Infinity;
  const base = Array.from({ length: n }, () => new Array(n).fill(INF));
  for (const [u, v, w] of roads) {
    if (w < base[u][v]) base[u][v] = base[v][u] = w;
  }
  let count = 0;
  for (let mask = 0; mask < 1 << n; mask++) { // mask = branches that stay open
    const nodes = [];
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) nodes.push(i);
    const dist = base.map((row) => row.slice());
    for (const x of nodes) dist[x][x] = 0;
    for (const m of nodes) { // Floyd-Warshall restricted to open branches
      for (const a of nodes) {
        if (dist[a][m] === INF) continue;
        for (const b of nodes) {
          if (dist[a][m] + dist[m][b] < dist[a][b]) dist[a][b] = dist[a][m] + dist[m][b];
        }
      }
    }
    let ok = true;
    for (const a of nodes) {
      for (const b of nodes) {
        if (dist[a][b] > maxDistance) { ok = false; break; }
      }
      if (!ok) break;
    }
    if (ok) count++;
  }
  return count;
};

module.exports = { numberOfSets };
