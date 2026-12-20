/**
 * @param {number[][]} edges
 * @param {number[]} patience
 * @return {number}
 */
var networkBecomesIdle = function (edges, patience) {
  const n = patience.length;
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }
  // BFS from the master server gives the shortest distance to every node.
  const dist = new Array(n).fill(-1);
  dist[0] = 0;
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const v of graph[u]) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        queue.push(v);
      }
    }
  }
  let latest = 0;
  for (let i = 1; i < n; i++) {
    const rtt = 2 * dist[i];
    const lastSend = Math.floor((rtt - 1) / patience[i]) * patience[i]; // last resend before the first reply
    latest = Math.max(latest, lastSend + rtt);
  }
  return latest + 1;
};

module.exports = { networkBecomesIdle };
