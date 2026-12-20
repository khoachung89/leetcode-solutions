/**
 * @param {number[]} scores
 * @param {number[][]} edges
 * @return {number}
 */
var maximumScore = function (scores, edges) {
  const n = scores.length;
  // For every node keep only its 3 best-scoring neighbours.
  const top = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    top[a].push(b);
    top[b].push(a);
  }
  for (let v = 0; v < n; v++) {
    top[v].sort((u, w) => scores[w] - scores[u]);
    top[v].length = Math.min(top[v].length, 3);
  }

  let best = -1;
  // The edge (a, b) is the middle of the sequence x - a - b - y.
  for (const [a, b] of edges) {
    for (const x of top[a]) {
      if (x === b) continue;
      for (const y of top[b]) {
        if (y === a || y === x) continue;
        best = Math.max(best, scores[x] + scores[a] + scores[b] + scores[y]);
      }
    }
  }
  return best;
};

module.exports = { maximumScore };
