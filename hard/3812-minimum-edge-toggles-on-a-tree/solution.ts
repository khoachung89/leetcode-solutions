export function minimumFlips(n: number, edges: number[][], start: string, target: string): number[] {
  const need: number[] = new Array(n);
  let odd = 0;
  for (let i = 0; i < n; i++) {
    need[i] = start[i] !== target[i] ? 1 : 0;
    odd ^= need[i];
  }
  if (odd) return [-1];
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], i) => {
    adj[a].push([b, i]);
    adj[b].push([a, i]);
  });
  const parent: number[] = new Array(n).fill(-1);
  const parentEdge: number[] = new Array(n).fill(-1);
  const visited: boolean[] = new Array(n).fill(false);
  const order: number[] = [0];
  const stack: number[] = [0];
  visited[0] = true;
  while (stack.length) {
    const u = stack.pop()!;
    for (const [v, i] of adj[u]) {
      if (!visited[v]) {
        visited[v] = true;
        parent[v] = u;
        parentEdge[v] = i;
        order.push(v);
        stack.push(v);
      }
    }
  }
  const chosen: number[] = [];
  for (let k = order.length - 1; k > 0; k--) {
    const u = order[k];
    if (need[u]) {
      chosen.push(parentEdge[u]);
      need[parent[u]] ^= 1;
    }
  }
  return chosen.sort((a, b) => a - b);
}
