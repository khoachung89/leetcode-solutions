export function countUnguarded(m: number, n: number, guards: number[][], walls: number[][]): number {
  // 0 = free and unseen, 1 = guard, 2 = wall, 3 = seen by a guard
  const grid = new Uint8Array(m * n);
  for (const [r, c] of guards) grid[r * n + c] = 1;
  for (const [r, c] of walls) grid[r * n + c] = 2;

  // Walk `count` cells starting at index `start`, moving by `step`.
  const sweep = (start: number, step: number, count: number): void => {
    let seeing = false;
    for (let k = 0, idx = start; k < count; k++, idx += step) {
      const v = grid[idx];
      if (v === 1) seeing = true;
      else if (v === 2) seeing = false;
      else if (seeing) grid[idx] = 3;
    }
  };

  for (let r = 0; r < m; r++) {
    sweep(r * n, 1, n);
    sweep(r * n + n - 1, -1, n);
  }
  for (let c = 0; c < n; c++) {
    sweep(c, n, m);
    sweep((m - 1) * n + c, -n, m);
  }
  let count = 0;
  for (let i = 0; i < m * n; i++) if (grid[i] === 0) count++;
  return count;
}
