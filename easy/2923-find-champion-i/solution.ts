export function findChampion(grid: number[][]): number {
  // Elimination: keep a candidate; whoever beats it takes its place.
  let cand = 0;
  for (let i = 1; i < grid.length; i++) {
    if (grid[i][cand] === 1) cand = i;
  }
  return cand;
}
