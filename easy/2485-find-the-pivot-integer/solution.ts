export function pivotInteger(n: number): number {
  // 1 + ... + x == x + ... + n  <=>  x * x == n * (n + 1) / 2
  const total = (n * (n + 1)) / 2;
  const x = Math.round(Math.sqrt(total));
  return x * x === total ? x : -1;
}
