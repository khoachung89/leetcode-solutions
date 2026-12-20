/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} distanceThreshold
 * @return {number}
 */
var findTheCity = function (n, edges, distanceThreshold) {
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)),
  );
  for (const [u, v, w] of edges) {
    dist[u][v] = Math.min(dist[u][v], w);
    dist[v][u] = Math.min(dist[v][u], w);
  }
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      const dik = dist[i][k];
      if (dik === Infinity) continue;
      for (let j = 0; j < n; j++) {
        if (dik + dist[k][j] < dist[i][j]) dist[i][j] = dik + dist[k][j];
      }
    }
  }
  let bestCity = -1, bestCount = n + 1;
  for (let i = 0; i < n; i++) {
    let count = 0;
    for (let j = 0; j < n; j++) if (j !== i && dist[i][j] <= distanceThreshold) count++;
    if (count <= bestCount) {
      bestCity = i;
      bestCount = count;
    }
  }
  return bestCity;
};

module.exports = { findTheCity };
