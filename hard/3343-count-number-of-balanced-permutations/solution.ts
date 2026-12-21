const MOD = 1000000007;

// (a * b) % MOD without leaving the exact range of a double
function mulMod(a: number, b: number): number {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function powMod(base: number, exp: number): number {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

export function countBalancedPermutations(num: string): number {
  const n = num.length;
  const cnt: number[] = new Array(10).fill(0);
  for (let i = 0; i < n; i++) cnt[num.charCodeAt(i) - 48]++;
  let total = 0;
  for (let d = 0; d < 10; d++) total += d * cnt[d];
  if (total % 2 === 1) return 0;
  const half = total / 2;
  const even = Math.ceil(n / 2); // positions 0, 2, 4, ...
  const odd = n - even;

  const fact: number[] = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mulMod(fact[i - 1], i);
  const inv: number[] = new Array(n + 1).fill(1);
  inv[n] = powMod(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mulMod(inv[i], i);

  // dp[j][s]: j digits placed on even positions so far with sum s,
  // weighted by 1 / (a! * (c - a)!) for every digit already split
  let dp: number[][] = Array.from({ length: even + 1 }, () => new Array(half + 1).fill(0));
  dp[0][0] = 1;
  for (let d = 0; d < 10; d++) {
    const c = cnt[d];
    if (c === 0) continue;
    const nxt: number[][] = Array.from({ length: even + 1 }, () => new Array(half + 1).fill(0));
    for (let j = 0; j <= even; j++) {
      for (let s = 0; s <= half; s++) {
        const v = dp[j][s];
        if (v === 0) continue;
        for (let a = 0; a <= c; a++) {
          // a copies of d on even positions, c - a on odd ones
          const nj = j + a;
          const ns = s + a * d;
          if (nj > even || ns > half) break;
          nxt[nj][ns] = (nxt[nj][ns] + mulMod(mulMod(v, inv[a]), inv[c - a])) % MOD;
        }
      }
    }
    dp = nxt;
  }
  return mulMod(mulMod(dp[even][half], fact[even]), fact[odd]);
}
