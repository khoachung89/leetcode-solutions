export function minOperations(n: number): number {
  // Sum of distances from the mean n for the values below it: n^2 / 4, rounded down
  return Math.floor((n * n) / 4);
}
