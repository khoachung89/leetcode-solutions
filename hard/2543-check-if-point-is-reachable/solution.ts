export function isReachable(targetX: number, targetY: number): boolean {
  let a = targetX;
  let b = targetY;
  while (b !== 0) [a, b] = [b, a % b];
  // reachable exactly when the gcd is a power of two
  return (a & (a - 1)) === 0;
}
