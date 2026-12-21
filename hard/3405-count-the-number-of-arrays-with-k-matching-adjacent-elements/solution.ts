const MOD = 1000000007;

// a * b % MOD without losing precision: split b into 16-bit halves
function mul(a: number, b: number): number {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b: number, e: number): number {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}

export function countGoodArrays(n: number, m: number, k: number): number {
  // choose which k of the n - 1 adjacent pairs are equal, m choices for the first value,
  // and m - 1 choices for every value that starts a new block
  const fact: number[] = new Array(n).fill(1);
  for (let i = 1; i < n; i++) fact[i] = mul(fact[i - 1], i);
  const choose = mul(fact[n - 1], power(mul(fact[k], fact[n - 1 - k]), MOD - 2));
  return mul(mul(choose, m), power(m - 1, n - 1 - k));
}
