export function threeFibonacciSum(n: number): boolean {
  // slide a window of three consecutive Fibonacci numbers
  let a = 0;
  let b = 1;
  let c = 1;
  while (a + b + c <= n) {
    if (a + b + c === n) return true;
    [a, b, c] = [b, c, b + c];
  }
  return false;
}
