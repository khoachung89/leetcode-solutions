export function collectTheCoins(coins: number[], edges: number[][]): number {
  const n = coins.length;
  const adj: number[][] = Array.from({ length: n }, () => []);
  const deg: number[] = new Array(n).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    deg[u]++;
    deg[v]++;
  }
  const removed: boolean[] = new Array(n).fill(false);

  // 1. Peel off leaves without coins, repeatedly.
  const queue: number[] = [];
  for (let u = 0; u < n; u++) if (deg[u] === 1 && coins[u] === 0) queue.push(u);
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    removed[u] = true;
    for (const v of adj[u]) {
      if (!removed[v]) {
        deg[v]--;
        if (deg[v] === 1 && coins[v] === 0) queue.push(v);
      }
    }
  }

  // 2. Two rounds of removing every remaining leaf.
  for (let round = 0; round < 2; round++) {
    const leaves: number[] = [];
    for (let u = 0; u < n; u++) if (!removed[u] && deg[u] === 1) leaves.push(u);
    for (const u of leaves) removed[u] = true;
    for (const u of leaves) for (const v of adj[u]) if (!removed[v]) deg[v]--;
  }

  let remaining = 0;
  for (let u = 0; u < n; u++) if (!removed[u]) remaining++;
  return Math.max(0, (remaining - 1) * 2);
}
