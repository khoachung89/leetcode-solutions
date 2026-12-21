export function removeZeros(n: number): number {
  let result = 0;
  let place = 1;
  while (n > 0) {
    const d = n % 10;
    n = Math.floor(n / 10);
    if (d !== 0) {
      result += d * place;
      place *= 10;
    }
  }
  return result;
}
