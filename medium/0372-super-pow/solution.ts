const MOD = 1337;

// base^exp mod 1337 for a small exponent (a single digit or 10).
function powMod(base: number, exp: number): number {
  let result = 1;
  for (let i = 0; i < exp; i++) result = (result * base) % MOD;
  return result;
}

export function superPow(a: number, b: number[]): number {
  a %= MOD;
  let result = 1;
  // a^(10*rest + d) = (a^rest)^10 * a^d, read the exponent's digits left to right.
  for (const d of b) result = (powMod(result, 10) * powMod(a, d)) % MOD;
  return result;
}
