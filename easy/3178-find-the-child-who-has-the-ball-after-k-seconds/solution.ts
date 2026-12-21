export function numberOfChild(n: number, k: number): number {
  const period = 2 * (n - 1); // one trip to the end and back
  const r = k % period;
  return r < n ? r : period - r;
}
