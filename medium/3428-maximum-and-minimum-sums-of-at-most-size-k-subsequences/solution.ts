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

export function minMaxSums(nums: number[], k: number): number {
  const n = nums.length;
  const fact: number[] = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mulMod(fact[i - 1], i);
  const inv: number[] = new Array(n + 1).fill(1);
  inv[n] = powMod(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mulMod(inv[i], i);
  const comb = (a: number, b: number): number => mulMod(mulMod(fact[a], inv[b]), inv[a - b]);

  // ways[c] = number of ways to pick at most k - 1 of c other elements.
  const ways: number[] = new Array(n).fill(0);
  for (let c = 0; c < n; c++) {
    let s = 0;
    for (let j = 0; j <= Math.min(c, k - 1); j++) s = (s + comb(c, j)) % MOD;
    ways[c] = s;
  }

  const a = [...nums].sort((x, y) => x - y);
  let total = 0;
  for (let i = 0; i < n; i++) {
    // a[i] is the maximum when the others come from the i smaller elements,
    // and the minimum when they come from the n - 1 - i larger ones.
    total = (total + mulMod(a[i] % MOD, (ways[i] + ways[n - 1 - i]) % MOD)) % MOD;
  }
  return total;
}
