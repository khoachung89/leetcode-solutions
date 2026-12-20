export function checkIfPrerequisite(
  numCourses: number,
  prerequisites: number[][],
  queries: number[][]
): boolean[] {
  const n = numCourses;
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg: number[] = new Array(n).fill(0);
  for (const [a, b] of prerequisites) {
    adj[a].push(b);
    indeg[b]++;
  }
  // pre[v][u] is true when u is a (direct or indirect) prerequisite of v.
  const pre: boolean[][] = Array.from({ length: n }, () => new Array(n).fill(false));
  const queue: number[] = [];
  for (let u = 0; u < n; u++) if (indeg[u] === 0) queue.push(u);
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head]; // every prerequisite of u is already known
    for (const v of adj[u]) {
      pre[v][u] = true;
      for (let w = 0; w < n; w++) if (pre[u][w]) pre[v][w] = true; // u's prerequisites are v's too
      if (--indeg[v] === 0) queue.push(v);
    }
  }
  return queries.map(([u, v]) => pre[v][u]);
}
