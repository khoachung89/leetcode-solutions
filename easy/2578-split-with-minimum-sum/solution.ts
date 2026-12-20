export function splitNum(num: number): number {
  const digits = String(num).split("").map(Number).sort((x, y) => x - y);
  let a = 0;
  let b = 0;
  for (let i = 0; i < digits.length; i++) {
    if (i % 2 === 0) a = a * 10 + digits[i];
    else b = b * 10 + digits[i];
  }
  return a + b;
}
