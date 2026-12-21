export function maxSum(grid: number[][], limits: number[], k: number): number {
  const pool: number[] = [];
  grid.forEach((row, i) => {
    pool.push(...[...row].sort((a, b) => b - a).slice(0, limits[i]));
  });
  pool.sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < Math.min(k, pool.length); i++) total += pool[i];
  return total;
}
