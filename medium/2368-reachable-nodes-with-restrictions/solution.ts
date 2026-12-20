export function reachableNodes(n: number, edges: number[][], restricted: number[]): number {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const blocked: boolean[] = new Array(n).fill(false); // restricted or already visited
  for (const r of restricted) blocked[r] = true;
  blocked[0] = true;
  const queue: number[] = [0];
  for (let head = 0; head < queue.length; head++) {
    for (const v of adj[queue[head]]) {
      if (!blocked[v]) {
        blocked[v] = true;
        queue.push(v);
      }
    }
  }
  return queue.length;
}
