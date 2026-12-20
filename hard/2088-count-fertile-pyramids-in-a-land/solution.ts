export function countPyramids(grid: number[][]): number {
  const n = grid[0].length;
  // h[j]: height of the tallest pyramid with apex at (row, j),
  // growing towards the rows processed before it.
  const count = (rows: number[][]): number => {
    let total = 0;
    let below: number[] = new Array(n).fill(0);
    for (const row of rows) {
      const cur: number[] = new Array(n).fill(0);
      for (let j = 0; j < n; j++) {
        if (row[j] === 0) continue;
        if (j === 0 || j === n - 1) cur[j] = 1;
        else cur[j] = 1 + Math.min(below[j - 1], below[j], below[j + 1]);
        total += cur[j] - 1; // heights 2..h are all valid pyramids
      }
      below = cur;
    }
    return total;
  };
  return count([...grid].reverse()) + count(grid);
}
