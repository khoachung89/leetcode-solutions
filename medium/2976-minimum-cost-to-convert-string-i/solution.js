/**
 * @param {string} source
 * @param {string} target
 * @param {character[]} original
 * @param {character[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (source, target, original, changed, cost) {
  const INF = Infinity;
  const dist = Array.from({ length: 26 }, (_, i) => Array.from({ length: 26 }, (_, j) => (i === j ? 0 : INF)));
  for (let e = 0; e < cost.length; e++) {
    const u = original[e].charCodeAt(0) - 97, v = changed[e].charCodeAt(0) - 97;
    if (cost[e] < dist[u][v]) dist[u][v] = cost[e];
  }
  for (let k = 0; k < 26; k++)
    for (let i = 0; i < 26; i++) {
      if (dist[i][k] === INF) continue;
      for (let j = 0; j < 26; j++)
        if (dist[i][k] + dist[k][j] < dist[i][j]) dist[i][j] = dist[i][k] + dist[k][j];
    }
  let total = 0;
  for (let i = 0; i < source.length; i++) {
    const d = dist[source.charCodeAt(i) - 97][target.charCodeAt(i) - 97];
    if (d === INF) return -1;
    total += d;
  }
  return total;
};

module.exports = { minimumCost };
