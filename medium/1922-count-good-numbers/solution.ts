const MOD = 1000000007n;

function power(base: bigint, exp: bigint): bigint {
  let result = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return result;
}

export function countGoodNumbers(n: number): number {
  const big = BigInt(n);
  const evenPositions = (big + 1n) / 2n; // 5 choices each
  const oddPositions = big / 2n; // 4 choices each
  return Number((power(5n, evenPositions) * power(4n, oddPositions)) % MOD);
}
