const MOD = 1000000007n;

function powMod(base: bigint, exp: bigint): bigint {
  let result = 1n;
  base %= MOD;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    exp >>= 1n;
  }
  return result;
}

export function sumOfNumbers(l: number, r: number, k: number): number {
  const m = BigInt(r - l + 1);
  const digitSum = BigInt(((l + r) * (r - l + 1)) / 2);
  const K = BigInt(k);
  const repunit = (((powMod(10n, K) - 1n + MOD) % MOD) * powMod(9n, MOD - 2n)) % MOD;
  return Number((((digitSum * powMod(m, K - 1n)) % MOD) * repunit) % MOD);
}
