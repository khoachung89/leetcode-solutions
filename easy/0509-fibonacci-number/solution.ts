export function fib(n: number): number {
  let a = 0; // F(i)
  let b = 1; // F(i + 1)
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
