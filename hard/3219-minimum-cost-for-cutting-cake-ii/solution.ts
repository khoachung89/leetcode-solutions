export function minimumCost(m: number, n: number, horizontalCut: number[], verticalCut: number[]): number {
  const h = [...horizontalCut].sort((a, b) => b - a);
  const v = [...verticalCut].sort((a, b) => b - a);
  let i = 0, j = 0, rows = 1, cols = 1, cost = 0;
  while (i < h.length || j < v.length) {
    if (j === v.length || (i < h.length && h[i] >= v[j])) {
      cost += h[i++] * cols; // a horizontal line crosses every column strip
      rows++;
    } else {
      cost += v[j++] * rows;
      cols++;
    }
  }
  return cost;
}
