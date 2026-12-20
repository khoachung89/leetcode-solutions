export function maxAbsValExpr(arr1: number[], arr2: number[]): number {
  let best = 0;
  for (const [p, q] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    let hi = -Infinity;
    let lo = Infinity;
    for (let i = 0; i < arr1.length; i++) {
      const v = p * arr1[i] + q * arr2[i] + i;
      if (v > hi) hi = v;
      if (v < lo) lo = v;
    }
    best = Math.max(best, hi - lo);
  }
  return best;
}
