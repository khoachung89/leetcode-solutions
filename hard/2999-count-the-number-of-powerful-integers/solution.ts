export function numberOfPowerfulInt(start: number, finish: number, limit: number, s: string): number {
  // How many integers in [0, x] end with s and use only digits <= limit.
  const count = (x: number): number => {
    const t = String(x);
    const p = t.length - s.length; // digits of the free prefix
    if (p < 0) return 0;
    let res = 0;
    for (let i = 0; i < p; i++) {
      const d = t.charCodeAt(i) - 48;
      if (d > limit) return res + Math.pow(limit + 1, p - i);
      res += d * Math.pow(limit + 1, p - 1 - i);
    }
    if (t.slice(p) >= s) res++; // same length strings compare like numbers
    return res;
  };
  return count(finish) - count(start - 1);
}
