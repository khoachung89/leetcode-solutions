export function pacificAtlantic(heights: number[][]): number[][] {
  const m = heights.length;
  const n = heights[0].length;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // Cells from which water can flow down to the starting cells.
  const climb = (starts: number[][]): boolean[][] => {
    const seen = Array.from({ length: m }, () => new Array<boolean>(n).fill(false));
    const stack: number[][] = [];
    for (const [r, c] of starts) {
      if (!seen[r][c]) {
        seen[r][c] = true;
        stack.push([r, c]);
      }
    }
    while (stack.length) {
      const [r, c] = stack.pop()!;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && !seen[nr][nc] && heights[nr][nc] >= heights[r][c]) {
          seen[nr][nc] = true;
          stack.push([nr, nc]);
        }
      }
    }
    return seen;
  };
  const pacStarts: number[][] = [];
  const atlStarts: number[][] = [];
  for (let c = 0; c < n; c++) {
    pacStarts.push([0, c]);
    atlStarts.push([m - 1, c]);
  }
  for (let r = 0; r < m; r++) {
    pacStarts.push([r, 0]);
    atlStarts.push([r, n - 1]);
  }
  const pacific = climb(pacStarts);
  const atlantic = climb(atlStarts);
  const result: number[][] = [];
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
    }
  }
  return result;
}
