export function getAncestors(n: number, edges: number[][]): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  const result: number[][] = Array.from({ length: n }, () => []);
  // Start a search from each node in increasing order: every node it reaches
  // gets the start node as an ancestor, so each list comes out sorted.
  const seen = new Int32Array(n).fill(-1); // seen[v] === src: v already reached from src
  for (let src = 0; src < n; src++) {
    seen[src] = src;
    const stack: number[] = [src];
    while (stack.length) {
      const u = stack.pop()!;
      for (const v of adj[u]) {
        if (seen[v] !== src) {
          seen[v] = src;
          result[v].push(src);
          stack.push(v);
        }
      }
    }
  }
  return result;
}
