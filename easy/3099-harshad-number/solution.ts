export function sumOfTheDigitsOfHarshadNumber(x: number): number {
  let s = 0;
  for (let v = x; v > 0; v = Math.floor(v / 10)) s += v % 10;
  return x % s === 0 ? s : -1;
}
