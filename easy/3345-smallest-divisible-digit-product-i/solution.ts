export function smallestNumber(n: number, t: number): number {
  for (let x = n; ; x++) {
    let prod = 1;
    for (let y = x; y > 0; y = Math.floor(y / 10)) prod *= y % 10;
    if (prod % t === 0) return x;
  }
}
