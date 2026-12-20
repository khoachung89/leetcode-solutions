export function mostProfitablePath(edges: number[][], bob: number, amount: number[]): number {
  const n = amount.length;
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    adj[a].push(b);
    adj[b].push(a);
  }

  // BFS from the root: parent and depth (= the second Alice reaches the node).
  const parent: number[] = new Array(n).fill(-1);
  const depth: number[] = new Array(n).fill(0);
  const seen: boolean[] = new Array(n).fill(false);
  const order: number[] = [0];
  seen[0] = true;
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    for (const v of adj[u]) {
      if (!seen[v]) {
        seen[v] = true;
        parent[v] = u;
        depth[v] = depth[u] + 1;
        order.push(v);
      }
    }
  }

  // Bob walks straight up to the root; record when he reaches each node.
  const bobTime: number[] = new Array(n).fill(n + 1);
  for (let node = bob, t = 0; node !== -1; node = parent[node], t++) bobTime[node] = t;

  // Alice's income at each node, in BFS order so the parent is done first.
  const income: number[] = new Array(n).fill(0);
  let best = -Infinity;
  for (const u of order) {
    let gain: number;
    if (depth[u] < bobTime[u]) gain = amount[u]; // Alice arrives first
    else if (depth[u] === bobTime[u]) gain = amount[u] / 2; // same second: split (amounts are even)
    else gain = 0; // Bob already opened the gate
    income[u] = gain + (u !== 0 ? income[parent[u]] : 0);
    if (u !== 0 && adj[u].length === 1) best = Math.max(best, income[u]); // a leaf
  }
  return best;
}
