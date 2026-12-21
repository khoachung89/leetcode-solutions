// Diagonal directions in clockwise order: down-right, down-left, up-left, up-right.
const DIRS: [number, number][] = [[1, 1], [1, -1], [-1, -1], [-1, 1]];

export function lenOfVDiagonal(grid: number[][]): number {
  const n = grid.length, m = grid[0].length;
  const inside = (x: number, y: number): boolean => x >= 0 && x < n && y >= 0 && y < m;
  const make = (): Int32Array[] => Array.from({ length: n }, () => new Int32Array(m));

  // Visit cells so that the neighbour in direction d is always computed first.
  const walk = (d: number, fn: (i: number, j: number) => void): void => {
    const [di, dj] = DIRS[d];
    for (let r = 0; r < n; r++) {
      const i = di === 1 ? n - 1 - r : r;
      for (let c = 0; c < m; c++) fn(i, dj === 1 ? m - 1 - c : c);
    }
  };

  // straight[d][i][j]: length of the 2,0,2,0... run from (i, j) going in direction d.
  const straight: Int32Array[][] = [];
  for (let d = 0; d < 4; d++) {
    const [di, dj] = DIRS[d];
    const f = make();
    walk(d, (i, j) => {
      const v = grid[i][j];
      if (v === 1) return;
      f[i][j] = 1;
      const x = i + di, y = j + dj;
      if (inside(x, y) && grid[x][y] === 2 - v) f[i][j] += f[x][y];
    });
    straight.push(f);
  }

  // bent[d][i][j]: same, but one clockwise turn is still allowed.
  const bent: Int32Array[][] = [];
  for (let d = 0; d < 4; d++) {
    const [di, dj] = DIRS[d];
    const t = (d + 1) % 4;
    const [ti, tj] = DIRS[t];
    const f = make();
    walk(d, (i, j) => {
      const v = grid[i][j];
      if (v === 1) return;
      let best = 0;
      let x = i + di, y = j + dj;
      if (inside(x, y) && grid[x][y] === 2 - v) best = f[x][y];
      x = i + ti; y = j + tj;
      if (inside(x, y) && grid[x][y] === 2 - v) best = Math.max(best, straight[t][x][y]);
      f[i][j] = 1 + best;
    });
    bent.push(f);
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (grid[i][j] !== 1) continue;
      ans = Math.max(ans, 1);
      for (let d = 0; d < 4; d++) {
        const x = i + DIRS[d][0], y = j + DIRS[d][1];
        if (inside(x, y) && grid[x][y] === 2) ans = Math.max(ans, 1 + bent[d][x][y]);
      }
    }
  }
  return ans;
}
