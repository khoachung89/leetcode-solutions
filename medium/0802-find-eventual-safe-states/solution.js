/**
 * @param {number[][]} graph
 * @return {number[]}
 */
var eventualSafeNodes = function (graph) {
  const n = graph.length;
  const outDeg = graph.map((edges) => edges.length);
  const preds = Array.from({ length: n }, () => []); // reversed edges
  graph.forEach((edges, u) => edges.forEach((v) => preds[v].push(u)));
  // Peel terminal nodes off like a topological sort on the reversed graph.
  const queue = [];
  for (let u = 0; u < n; u++) if (outDeg[u] === 0) queue.push(u);
  const safe = new Array(n).fill(false);
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    safe[v] = true;
    for (const u of preds[v]) {
      if (--outDeg[u] === 0) queue.push(u); // every edge of u leads to a safe node
    }
  }
  const result = [];
  for (let u = 0; u < n; u++) if (safe[u]) result.push(u);
  return result;
};

module.exports = { eventualSafeNodes };
