function popcount(x: number): number {
  let c = 0;
  while (x) {
    x &= x - 1; // clear the lowest set bit
    c++;
  }
  return c;
}

export function sortByBits(arr: number[]): number[] {
  // Sort by (number of set bits, value).
  return arr.slice().sort((a, b) => popcount(a) - popcount(b) || a - b);
}
