export function sumAndMultiply(n: number): number {
  let x = 0;
  let sum = 0;
  for (const c of String(n)) {
    const d = c.charCodeAt(0) - 48;
    if (d !== 0) {
      x = x * 10 + d;
      sum += d;
    }
  }
  return x * sum;
}
