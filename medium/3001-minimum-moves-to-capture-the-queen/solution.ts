export function minMovesToCaptureTheQueen(
  a: number, b: number, c: number, d: number, e: number, f: number,
): number {
  // mid lies strictly between lo and hi
  const between = (lo: number, mid: number, hi: number): boolean =>
    Math.min(lo, hi) < mid && mid < Math.max(lo, hi);
  // Rook along the row or the column, unless the bishop stands in the way
  if (a === e && !(c === a && between(b, d, f))) return 1;
  if (b === f && !(d === b && between(a, c, e))) return 1;
  // Bishop along a diagonal, unless the rook stands in the way
  if (c - d === e - f && !(a - b === e - f && between(c, a, e))) return 1;
  if (c + d === e + f && !(a + b === e + f && between(c, a, e))) return 1;
  // The rook can always do it in two moves
  return 2;
}
