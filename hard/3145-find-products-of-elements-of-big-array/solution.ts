export function findProductsOfElements(queries: number[][]): number[] {
  // Exponent sums reach ~5e16, past 2^53, so everything runs in BigInt.
  const onesAtBit = (x: bigint, b: bigint): bigint => {
    const half = 1n << b, period = half << 1n;
    const rem = (x + 1n) % period - half;
    return ((x + 1n) / period) * half + (rem > 0n ? rem : 0n);
  };
  const bitsUpto = (x: bigint): bigint => {
    let total = 0n;
    for (let b = 0n; (1n << b) <= x; b++) total += onesAtBit(x, b);
    return total;
  };
  const expsUpto = (x: bigint): bigint => {
    let total = 0n;
    for (let b = 0n; (1n << b) <= x; b++) total += onesAtBit(x, b) * b;
    return total;
  };
  const prefix = (k: bigint): bigint => {
    if (k === 0n) return 0n;
    let lo = 0n, hi = 1n;
    while (bitsUpto(hi) <= k) hi *= 2n;
    while (lo < hi) {
      const mid = (lo + hi + 1n) / 2n;
      if (bitsUpto(mid) <= k) lo = mid;
      else hi = mid - 1n;
    }
    let total = expsUpto(lo);
    let rem = k - bitsUpto(lo);
    const x = lo + 1n;
    for (let b = 0n; rem > 0n; b++) {
      if ((x >> b) & 1n) {
        total += b;
        rem--;
      }
    }
    return total;
  };
  const powMod = (e: bigint, m: bigint): bigint => {
    let result = 1n % m, base = 2n % m;
    while (e > 0n) {
      if (e & 1n) result = (result * base) % m;
      base = (base * base) % m;
      e >>= 1n;
    }
    return result;
  };
  return queries.map(([l, r, m]) => {
    const e = prefix(BigInt(r) + 1n) - prefix(BigInt(l));
    return Number(powMod(e, BigInt(m)));
  });
}
