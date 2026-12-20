export function selfDividingNumbers(left: number, right: number): number[] {
  const ok = (x: number): boolean => {
    for (let y = x; y > 0; y = Math.floor(y / 10)) {
      const d = y % 10;
      if (d === 0 || x % d !== 0) return false;
    }
    return true;
  };
  const result: number[] = [];
  for (let x = left; x <= right; x++) if (ok(x)) result.push(x);
  return result;
}
