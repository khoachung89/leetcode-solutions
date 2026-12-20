export function getNoZeroIntegers(n: number): number[] {
  const noZero = (x: number): boolean => {
    for (; x > 0; x = Math.floor(x / 10)) {
      if (x % 10 === 0) return false;
    }
    return true;
  };
  // Try a = 1, 2, ...; a valid split always shows up quickly.
  for (let a = 1; a < n; a++) {
    if (noZero(a) && noZero(n - a)) return [a, n - a];
  }
  return [];
}
