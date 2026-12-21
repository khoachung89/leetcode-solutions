const MOD = 1000000007;

/** (a * b) % MOD without losing precision (a, b < MOD). */
function mulMod(a: number, b: number): number {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

function powMod(a: number, e: number): number {
  let r = 1;
  a %= MOD;
  while (e > 0) {
    if (e & 1) r = mulMod(r, a);
    a = mulMod(a, a);
    e >>>= 1;
  }
  return r;
}

export function numberOfWays(n: number, x: number, y: number): number {
  // f[j]: ways to send the performers seen so far onto j chosen (ordered) stages,
  // every one of those j stages getting at least one performer.
  const f: number[] = new Array(x + 1).fill(0);
  f[0] = 1;
  for (let p = 0; p < n; p++) {
    for (let j = x; j >= 1; j--) {
      // the new performer joins one of j used stages, or opens one of j "new" slots
      f[j] = mulMod((f[j] + f[j - 1]) % MOD, j);
    }
    f[0] = 0;
  }
  let ans = 0, comb = 1, powy = 1; // comb = C(x, j), powy = y^j
  for (let j = 1; j <= x; j++) {
    comb = mulMod(mulMod(comb, x - j + 1), powMod(j, MOD - 2));
    powy = mulMod(powy, y);
    ans = (ans + mulMod(mulMod(comb, f[j]), powy)) % MOD;
  }
  return ans;
}
