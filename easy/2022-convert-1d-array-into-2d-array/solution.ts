export function construct2DArray(original: number[], m: number, n: number): number[][] {
  if (m * n !== original.length) return [];
  const grid: number[][] = [];
  for (let r = 0; r < m; r++) grid.push(original.slice(r * n, (r + 1) * n));
  return grid;
}
