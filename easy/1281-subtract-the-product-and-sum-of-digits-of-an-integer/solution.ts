export function subtractProductAndSum(n: number): number {
  let product = 1;
  let total = 0;
  while (n > 0) {
    const digit = n % 10; // peel off the last digit
    n = Math.floor(n / 10);
    product *= digit;
    total += digit;
  }
  return product - total;
}
