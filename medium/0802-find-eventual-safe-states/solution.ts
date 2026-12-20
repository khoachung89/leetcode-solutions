export function eventualSafeNodes(graph: number[][]): number[] {
  const n = graph.length;
  const outDeg = graph.map((edges) => edges.length);
  const preds: number[][] = Array.from({ length: n }, () => []); // reversed edges
  graph.forEach((edges, u) => edges.forEach((v) => preds[v].push(u)));
  // Peel terminal nodes off like a topological sort on the reversed graph.
  const queue: number[] = [];
  for (let u = 0; u < n; u++) if (outDeg[u] === 0) queue.push(u);
  const safe: boolean[] = new Array(n).fill(false);
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    safe[v] = true;
    for (const u of preds[v]) {
      if (--outDeg[u] === 0) queue.push(u); // every edge of u leads to a safe node
    }
  }
  const result: number[] = [];
  for (let u = 0; u < n; u++) if (safe[u]) result.push(u);
  return result;
}
