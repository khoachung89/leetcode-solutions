export function sumZero(n: number): number[] {
  // Pair every k with -k; an odd n also gets a 0 in the middle.
  const res: number[] = [];
  for (let k = 1; k <= Math.floor(n / 2); k++) {
    res.push(k, -k);
  }
  if (n % 2 === 1) res.push(0);
  return res;
}
