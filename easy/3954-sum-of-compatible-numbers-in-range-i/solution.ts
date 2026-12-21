export function sumOfGoodIntegers(n: number, k: number): number {
  let total = 0;
  for (let x = Math.max(1, n - k); x <= n + k; x++) {
    if ((n & x) === 0) total += x;
  }
  return total;
}
