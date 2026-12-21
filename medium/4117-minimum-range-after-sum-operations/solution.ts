export function minRange(a: number, b: number, c: number): number {
  const [x, y, z] = [a, b, c].sort((p, q) => p - q);
  return Math.min(z - x, y);
}
