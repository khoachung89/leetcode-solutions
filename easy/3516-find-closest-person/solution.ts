export function findClosest(x: number, y: number, z: number): number {
  const d1 = Math.abs(x - z), d2 = Math.abs(y - z);
  if (d1 === d2) return 0;
  return d1 < d2 ? 1 : 2;
}
