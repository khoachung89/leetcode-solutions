export function longestString(x: number, y: number, z: number): number {
  // "AA" and "BB" must alternate; "AB" blocks all fit together.
  const pairs = 2 * Math.min(x, y) + (x !== y ? 1 : 0);
  return 2 * (pairs + z);
}
