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

export function numberOfSequence(n: number, sick: number[]): number {
  const fact: bigint[] = new Array(n + 1);
  fact[0] = 1n;
  for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  let ans = fact[n - sick.length];
  let denom = 1n;
  // Gaps at both ends: infection spreads from one side only.
  denom = (denom * fact[sick[0]]) % MOD;
  denom = (denom * fact[n - 1 - sick[sick.length - 1]]) % MOD;
  // Inner gaps: each step picks the left or the right end, except the last.
  for (let i = 1; i < sick.length; i++) {
    const g = sick[i] - sick[i - 1] - 1;
    if (g > 0) {
      denom = (denom * fact[g]) % MOD;
      ans = (ans * power(2n, BigInt(g - 1))) % MOD;
    }
  }
  return Number((ans * power(denom, MOD - 2n)) % MOD);
}
