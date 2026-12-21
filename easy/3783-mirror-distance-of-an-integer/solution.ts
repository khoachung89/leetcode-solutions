export function mirrorDistance(n: number): number {
  let rev = 0;
  for (let x = n; x > 0; x = Math.floor(x / 10)) rev = rev * 10 + (x % 10);
  return Math.abs(n - rev);
}
