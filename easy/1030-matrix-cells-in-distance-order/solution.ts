export function allCellsDistOrder(rows: number, cols: number, rCenter: number, cCenter: number): number[][] {
  // Bucket sort: distances are small integers, at most (rows - 1) + (cols - 1).
  const buckets: number[][][] = Array.from({ length: rows + cols - 1 }, () => []);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      buckets[Math.abs(r - rCenter) + Math.abs(c - cCenter)].push([r, c]);
    }
  }
  const result: number[][] = [];
  for (const bucket of buckets) for (const cell of bucket) result.push(cell);
  return result;
}
