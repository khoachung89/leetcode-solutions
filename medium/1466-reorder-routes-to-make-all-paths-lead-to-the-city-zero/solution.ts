export function minReorder(n: number, connections: number[][]): number {
  // Store each road in both directions; the flag is 1 when the stored direction is the road's own.
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [a, b] of connections) {
    adj[a].push([b, 1]);
    adj[b].push([a, 0]);
  }
  const seen = new Array<boolean>(n).fill(false);
  seen[0] = true;
  const queue: number[] = [0];
  let flips = 0;
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const [v, away] of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        flips += away;
        queue.push(v);
      }
    }
  }
  return flips;
}
