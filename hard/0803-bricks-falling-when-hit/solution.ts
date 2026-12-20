export function hitBricks(grid: number[][], hits: number[][]): number[] {
  const rows = grid.length, cols = grid[0].length;
  const roof = rows * cols; // virtual node every top-row brick hangs from
  const parent: number[] = Array.from({ length: roof + 1 }, (_, i) => i);
  const size: number[] = new Array(roof + 1).fill(1);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const union = (a: number, b: number): void => {
    let ra = find(a), rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra;
    size[ra] += size[rb];
  };

  const g = grid.map((row) => row.slice());
  for (const [r, c] of hits) g[r][c] = 0; // remove every hit brick first

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const connect = (r: number, c: number): void => {
    const idx = r * cols + c;
    if (r === 0) union(idx, roof);
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] === 1) union(idx, nr * cols + nc);
    }
  };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (g[r][c] === 1) connect(r, c);

  const result: number[] = new Array(hits.length).fill(0);
  // Put the bricks back in reverse order; the roof component's growth is what fell.
  for (let i = hits.length - 1; i >= 0; i--) {
    const [r, c] = hits[i];
    if (grid[r][c] === 0) continue; // the hit struck empty space
    const before = size[find(roof)];
    g[r][c] = 1;
    connect(r, c);
    const after = size[find(roof)];
    result[i] = Math.max(0, after - before - 1); // minus the restored brick itself
  }
  return result;
}
