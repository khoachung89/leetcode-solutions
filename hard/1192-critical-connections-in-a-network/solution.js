/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number[][]}
 */
var criticalConnections = function (n, connections) {
  const adj = Array.from({ length: n }, () => []); // [neighbour, edge id]
  connections.forEach(([a, b], e) => {
    adj[a].push([b, e]);
    adj[b].push([a, e]);
  });
  const disc = new Array(n).fill(-1); // discovery time
  const low = new Array(n).fill(0); // earliest time reachable using one back edge
  const bridges = [];
  let timer = 0;
  for (let root = 0; root < n; root++) {
    if (disc[root] !== -1) continue;
    disc[root] = low[root] = timer++;
    // iterative DFS frame: [node, edge id used to enter it, next adjacency index]
    const stack = [[root, -1, 0]];
    while (stack.length) {
      const frame = stack[stack.length - 1];
      const [u, parentEdge, i] = frame;
      if (i < adj[u].length) {
        frame[2]++;
        const [v, e] = adj[u][i];
        if (e === parentEdge) continue;
        if (disc[v] === -1) {
          disc[v] = low[v] = timer++;
          stack.push([v, e, 0]);
        } else {
          low[u] = Math.min(low[u], disc[v]); // back edge
        }
      } else {
        stack.pop();
        if (stack.length) {
          const p = stack[stack.length - 1][0];
          low[p] = Math.min(low[p], low[u]);
          if (low[u] > disc[p]) bridges.push([p, u]); // u's subtree cannot climb above p
        }
      }
    }
  }
  return bridges;
};

module.exports = { criticalConnections };
