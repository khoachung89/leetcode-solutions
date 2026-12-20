export function minimumFuelCost(roads: number[][], seats: number): number {
  const n = roads.length + 1;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of roads) {
    adj[a].push(b);
    adj[b].push(a);
  }

  // Iterative DFS from the capital: record a parent and a visiting order.
  const parent: number[] = new Array(n).fill(-1);
  const seen: boolean[] = new Array(n).fill(false);
  const order: number[] = [];
  const stack: number[] = [0];
  seen[0] = true;
  while (stack.length) {
    const u = stack.pop()!;
    order.push(u);
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        stack.push(v);
      }
    }
  }

  // Children before parents: each node's subtree size is the number of
  // representatives crossing the edge to its parent, in ceil(size / seats) cars.
  const size: number[] = new Array(n).fill(1);
  let fuel = 0;
  for (let k = order.length - 1; k >= 0; k--) {
    const u = order[k];
    if (u === 0) continue;
    fuel += Math.ceil(size[u] / seats);
    size[parent[u]] += size[u];
  }
  return fuel;
}
