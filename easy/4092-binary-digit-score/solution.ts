export function calculateScore(a: number, b: number): number {
  const bits = (x: number): number => {
    let c = 0;
    while (x > 0) {
      c += x & 1;
      x >>= 1;
    }
    return c;
  };
  const s1 = bits(a);
  const s2 = bits(b);
  return s1 >= s2 ? s1 * s2 : Math.floor(s2 / s1);
}
