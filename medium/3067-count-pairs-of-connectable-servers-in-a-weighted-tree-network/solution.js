/**
 * @param {number[][]} edges
 * @param {number} signalSpeed
 * @return {number[]}
 */
var countPairsOfConnectableServers = function (edges, signalSpeed) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [a, b, w] of edges) {
    adj[a].push([b, w]);
    adj[b].push([a, w]);
  }
  // nodes of the branch rooted at start whose distance is divisible
  const count = (start, parent, dist) => {
    let cnt = 0;
    const stack = [[start, parent, dist]];
    while (stack.length) {
      const [u, p, d] = stack.pop();
      if (d % signalSpeed === 0) cnt++;
      for (const [v, w] of adj[u]) if (v !== p) stack.push([v, u, d + w]);
    }
    return cnt;
  };
  const ans = new Array(n).fill(0);
  for (let c = 0; c < n; c++) {
    let seen = 0; // good nodes in branches already processed
    for (const [v, w] of adj[c]) {
      const k = count(v, c, w);
      ans[c] += seen * k; // pair each with the earlier branches
      seen += k;
    }
  }
  return ans;
};

module.exports = { countPairsOfConnectableServers };
