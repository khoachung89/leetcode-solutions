/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @param {number} t
 * @return {number}
 */
var maxWeight = function (n, edges, k, t) {
  // reach[v * t + s] = 1 when a path with the current number of edges ends at v with weight s < t
  let reach = new Uint8Array(n * t);
  for (let v = 0; v < n; v++) reach[v * t] = 1;
  for (let step = 0; step < k; step++) {
    const nxt = new Uint8Array(n * t);
    for (const [u, v, w] of edges) {
      for (let s = 0; s + w < t; s++) {
        if (reach[u * t + s]) nxt[v * t + s + w] = 1;
      }
    }
    reach = nxt;
  }
  let best = -1;
  for (let v = 0; v < n; v++) {
    for (let s = t - 1; s > best; s--) {
      if (reach[v * t + s]) {
        best = s;
        break;
      }
    }
  }
  return best;
};

module.exports = { maxWeight };
