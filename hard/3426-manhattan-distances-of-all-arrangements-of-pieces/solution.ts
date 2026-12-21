const MOD = 1000000007;

// (a * b) % MOD without leaving the safe integer range.
const mulMod = (a: number, b: number): number =>
  ((a * Math.floor(b / 65536)) % MOD * 65536 + a * (b % 65536)) % MOD;

const powMod = (base: number, exp: number): number => {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
};

export function distanceSum(m: number, n: number, k: number): number {
  const cells = m * n;
  // Sum of Manhattan distances over all unordered pairs of cells.
  let pairSum = 0;
  for (let d = 1; d < m; d++) pairSum = (pairSum + mulMod(mulMod((d * (m - d)) % MOD, n), n)) % MOD;
  for (let d = 1; d < n; d++) pairSum = (pairSum + mulMod(mulMod((d * (n - d)) % MOD, m), m)) % MOD;

  // Each pair appears in C(cells - 2, k - 2) arrangements.
  const top = cells - 2, bottom = k - 2;
  const fact: number[] = new Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mulMod(fact[i - 1], i);
  const ways = mulMod(fact[top], powMod(mulMod(fact[bottom], fact[top - bottom]), MOD - 2));
  return mulMod(pairSum, ways);
}
