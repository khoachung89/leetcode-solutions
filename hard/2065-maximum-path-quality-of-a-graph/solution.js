/**
 * @param {number[]} values
 * @param {number[][]} edges
 * @param {number} maxTime
 * @return {number}
 */
var maximalPathQuality = function (values, edges, maxTime) {
  const n = values.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, t] of edges) {
    adj[u].push([v, t]);
    adj[v].push([u, t]);
  }
  const visits = new Array(n).fill(0); // how many times the current path is on each node
  visits[0] = 1;
  let best = 0;

  const dfs = (node, timeLeft, quality) => {
    if (node === 0) best = Math.max(best, quality);
    for (const [nxt, t] of adj[node]) {
      if (t <= timeLeft) {
        const gain = visits[nxt] === 0 ? values[nxt] : 0;
        visits[nxt]++;
        dfs(nxt, timeLeft - t, quality + gain);
        visits[nxt]--;
      }
    }
  };

  dfs(0, maxTime, values[0]);
  return best;
};

module.exports = { maximalPathQuality };
