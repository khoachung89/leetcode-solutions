export function deleteGreatestValue(grid: number[][]): number {
  const rows = grid.map((r) => [...r].sort((a, b) => a - b));
  let total = 0;
  for (let c = 0; c < rows[0].length; c++) {
    let best = 0;
    for (const r of rows) best = Math.max(best, r[c]);
    total += best;
  }
  return total;
}
