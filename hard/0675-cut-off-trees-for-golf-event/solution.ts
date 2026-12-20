export function cutOffTree(forest: number[][]): number {
  const rows = forest.length;
  const cols = forest[0].length;
  // The cutting order is fixed: trees from shortest to tallest.
  const trees: Array<[number, number, number]> = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (forest[r][c] > 1) trees.push([forest[r][c], r, c]);
  trees.sort((a, b) => a[0] - b[0]);

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // Fewest moves from (sr, sc) to (tr, tc) avoiding 0 cells, or -1.
  const steps = (sr: number, sc: number, tr: number, tc: number): number => {
    if (sr === tr && sc === tc) return 0;
    const seen: boolean[][] = Array.from({ length: rows }, () => new Array(cols).fill(false));
    seen[sr][sc] = true;
    let queue: Array<[number, number]> = [[sr, sc]];
    let d = 0;
    while (queue.length) {
      d++;
      const next: Array<[number, number]> = [];
      for (const [r, c] of queue) {
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || seen[nr][nc] || forest[nr][nc] === 0) continue;
          if (nr === tr && nc === tc) return d;
          seen[nr][nc] = true;
          next.push([nr, nc]);
        }
      }
      queue = next;
    }
    return -1;
  };

  let total = 0;
  let r = 0;
  let c = 0;
  for (const [, tr, tc] of trees) {
    const d = steps(r, c, tr, tc);
    if (d < 0) return -1;
    total += d;
    r = tr; // the tree becomes a 1 cell; we can still walk on it
    c = tc;
  }
  return total;
}
