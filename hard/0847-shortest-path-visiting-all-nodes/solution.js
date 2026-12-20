/**
 * @param {number[][]} graph
 * @return {number}
 */
var shortestPathLength = function (graph) {
  const n = graph.length;
  const full = (1 << n) - 1;
  if (n === 1) return 0;
  // state = (current node, set of visited nodes as a bitmask); start from every node at once
  const seen = Array.from({ length: n }, () => new Uint8Array(1 << n));
  let queue = [];
  for (let v = 0; v < n; v++) {
    seen[v][1 << v] = 1;
    queue.push([v, 1 << v]);
  }
  let steps = 0;
  while (queue.length > 0) {
    steps++;
    const next = [];
    for (const [node, mask] of queue) {
      for (const nxt of graph[node]) {
        const nmask = mask | (1 << nxt);
        if (nmask === full) return steps;
        if (!seen[nxt][nmask]) {
          seen[nxt][nmask] = 1;
          next.push([nxt, nmask]);
        }
      }
    }
    queue = next;
  }
  return -1; // unreachable for a connected graph
};

module.exports = { shortestPathLength };
