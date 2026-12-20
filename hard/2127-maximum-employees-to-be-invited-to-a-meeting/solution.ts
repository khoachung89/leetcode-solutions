export function maximumInvitations(favorite: number[]): number {
  const n = favorite.length;
  const indeg: number[] = new Array(n).fill(0);
  for (const f of favorite) indeg[f]++;

  // Peel off the trees hanging on the cycles (Kahn's algorithm).
  // chain[v] = longest path of tree nodes that ends just before v.
  const chain: number[] = new Array(n).fill(0);
  const queue: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) queue.push(i);
  for (let h = 0; h < queue.length; h++) {
    const u = queue[h];
    const v = favorite[u];
    chain[v] = Math.max(chain[v], chain[u] + 1);
    if (--indeg[v] === 0) queue.push(v);
  }

  // Whatever is left lies on cycles.
  let biggestCycle = 0;
  let pairsTotal = 0; // all 2-cycles with their two longest tails can sit together
  for (let i = 0; i < n; i++) {
    if (indeg[i] === 0) continue;
    let length = 0;
    let j = i;
    while (indeg[j] !== 0) {
      indeg[j] = 0; // mark visited
      length++;
      j = favorite[j];
    }
    if (length === 2) pairsTotal += 2 + chain[i] + chain[favorite[i]];
    else biggestCycle = Math.max(biggestCycle, length);
  }
  return Math.max(biggestCycle, pairsTotal);
}
