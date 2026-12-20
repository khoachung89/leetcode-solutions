export function commonFactors(a: number, b: number): number {
  let x = a, y = b;
  while (y !== 0) [x, y] = [y, x % y];
  const g = x;
  let count = 0;
  for (let i = 1; i * i <= g; i++) {
    if (g % i === 0) count += i * i === g ? 1 : 2;
  }
  return count;
}
