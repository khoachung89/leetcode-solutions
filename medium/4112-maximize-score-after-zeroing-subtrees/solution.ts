export function maxScore(parent: number[], op: number[], score: number[]): number {
  const n = parent.length;
  const children: number[][] = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const order: number[] = [0];
  for (let h = 0; h < order.length; h++) for (const v of children[order[h]]) order.push(v);
  const best: number[] = new Array(n).fill(0);
  for (let h = n - 1; h >= 0; h--) {
    const u = order[h], ch = children[u];
    if (ch.length === 0) {
      best[u] = score[u];
      continue;
    }
    let total = 0, low = Infinity;
    for (const v of ch) {
      total += best[v];
      low = Math.min(low, best[v]);
    }
    if (op[u] === 1 || low < 0) total -= low;
    best[u] = score[u] + total;
  }
  return best[0];
}
