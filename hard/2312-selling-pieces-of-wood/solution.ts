export function sellingWood(m: number, n: number, prices: number[][]): number {
  // best[h][w] = most money from an h x w piece (pieces cannot be rotated)
  const best: number[][] = [];
  for (let h = 0; h <= m; h++) best.push(new Array<number>(n + 1).fill(0));
  for (const [h, w, p] of prices) best[h][w] = Math.max(best[h][w], p);
  for (let h = 1; h <= m; h++) {
    const row = best[h];
    for (let w = 1; w <= n; w++) {
      let v = row[w];
      // vertical cuts: widths k and w - k (only up to half, the rest is symmetric)
      for (let k = 1; k * 2 <= w; k++) v = Math.max(v, row[k] + row[w - k]);
      // horizontal cuts: heights k and h - k
      for (let k = 1; k * 2 <= h; k++) v = Math.max(v, best[k][w] + best[h - k][w]);
      row[w] = v;
    }
  }
  return best[m][n];
}
