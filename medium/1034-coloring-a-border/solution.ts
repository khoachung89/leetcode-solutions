export function colorBorder(grid: number[][], row: number, col: number, color: number): number[][] {
  const m = grid.length, n = grid[0].length;
  const original = grid[row][col];
  const seen = Array.from({ length: m }, () => new Array<boolean>(n).fill(false));
  seen[row][col] = true;
  const stack: Array<[number, number]> = [[row, col]];
  const border: Array<[number, number]> = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (stack.length) {
    const [r, c] = stack.pop()!;
    let onBorder = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] !== original) {
        onBorder = true; // edge of the grid or a cell of another color
      } else if (!seen[nr][nc]) {
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
    if (onBorder) border.push([r, c]);
  }
  // Paint only after the search, so new colors do not confuse the neighbor checks.
  for (const [r, c] of border) grid[r][c] = color;
  return grid;
}
