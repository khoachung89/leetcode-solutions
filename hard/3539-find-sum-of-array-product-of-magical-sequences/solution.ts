const MOD = 1000000007;

// (a * b) % MOD without leaving the safe integer range
const mulMod = (a: number, b: number): number =>
  ((((a * (b >>> 16)) % MOD) * 65536) + a * (b & 65535)) % MOD;

const powMod = (a: number, e: number): number => {
  let r = 1;
  a %= MOD;
  while (e > 0) {
    if (e & 1) r = mulMod(r, a);
    a = mulMod(a, a);
    e >>= 1;
  }
  return r;
};

const popcount = (x: number): number => {
  let c = 0;
  while (x > 0) {
    c += x & 1;
    x >>= 1;
  }
  return c;
};

export function magicalSum(m: number, k: number, nums: number[]): number {
  const fact: number[] = [1];
  for (let i = 1; i <= m; i++) fact.push(mulMod(fact[i - 1], i));
  const invFact = fact.map((f) => powMod(f, MOD - 2));
  const W = m + 1, B = k + 1;
  const idx = (used: number, carry: number, bits: number): number => (used * W + carry) * B + bits;
  // dp[used][carry][bits] = sum of prod(nums[i]^c_i / c_i!)
  let dp: number[] = new Array<number>(W * W * B).fill(0);
  dp[idx(0, 0, 0)] = 1;
  for (const x of nums) {
    const weight: number[] = [1];
    let pw = 1;
    for (let c = 1; c <= m; c++) {
      pw = mulMod(pw, x % MOD);
      weight.push(mulMod(pw, invFact[c]));
    }
    const ndp: number[] = new Array<number>(W * W * B).fill(0);
    for (let used = 0; used <= m; used++) {
      for (let carry = 0; carry <= m; carry++) {
        for (let bits = 0; bits <= k; bits++) {
          const val = dp[idx(used, carry, bits)];
          if (val === 0) continue;
          for (let c = 0; used + c <= m; c++) {
            const total = carry + c;
            const nb = bits + (total & 1);
            if (nb > k) continue;
            const key = idx(used + c, total >> 1, nb);
            ndp[key] = (ndp[key] + mulMod(val, weight[c])) % MOD;
          }
        }
      }
    }
    dp = ndp;
  }
  let ans = 0;
  for (let carry = 0; carry <= m; carry++) {
    for (let bits = 0; bits <= k; bits++) {
      if (bits + popcount(carry) === k) ans = (ans + dp[idx(m, carry, bits)]) % MOD;
    }
  }
  return mulMod(ans, fact[m]);
}
