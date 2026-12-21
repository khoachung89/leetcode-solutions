export function createGrid(m: number, n: number): string[] {
  // Open the first row and the last column; block everything else.
  // The only route is then: all the way right, then all the way down.
  const grid: string[] = [];
  for (let i = 0; i < m; i++) {
    grid.push(i === 0 ? ".".repeat(n) : "#".repeat(n - 1) + ".");
  }
  return grid;
}
