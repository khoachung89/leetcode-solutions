export function minDays(n: number): number {
  const memo = new Map<number, number>();
  const go = (x: number): number => {
    if (x <= 1) return x;
    const cached = memo.get(x);
    if (cached !== undefined) return cached;
    // eat single oranges until x is divisible, then take the big step
    const res = 1 + Math.min((x % 2) + go(Math.floor(x / 2)), (x % 3) + go(Math.floor(x / 3)));
    memo.set(x, res);
    return res;
  };
  return go(n);
}
