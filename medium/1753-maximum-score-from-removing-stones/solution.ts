export function maximumScore(a: number, b: number, c: number): number {
  const [x, y, z] = [a, b, c].sort((p, q) => p - q);
  if (z >= x + y) return x + y;
  return Math.floor((x + y + z) / 2);
}
