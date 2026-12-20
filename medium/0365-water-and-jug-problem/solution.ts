export function canMeasureWater(x: number, y: number, target: number): boolean {
  // Every reachable total is a multiple of gcd(x, y) that fits in both jugs.
  if (target > x + y) return false;
  let a = x;
  let b = y;
  while (b !== 0) [a, b] = [b, a % b];
  return target % a === 0;
}
