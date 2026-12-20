const MOD = 1000000007;

// (a * b) % MOD without leaving the exact range of doubles.
function mulMod(a: number, b: number): number {
  return (((a * (b >>> 15)) % MOD) * 32768 + a * (b & 32767)) % MOD;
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

export function makeStringSorted(s: string): number {
  const n = s.length;
  const fact: number[] = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mulMod(fact[i - 1], i);
  const invFact: number[] = new Array(n + 1).fill(1);
  invFact[n] = powMod(fact[n], MOD - 2); // Fermat's little theorem
  for (let i = n; i > 0; i--) invFact[i - 1] = mulMod(invFact[i], i);

  const cnt: number[] = new Array(26).fill(0);
  let answer = 0;
  // The operation count equals the rank of s among its distinct permutations.
  for (let i = n - 1; i >= 0; i--) {
    const c = s.charCodeAt(i) - 97;
    cnt[c]++;
    let smaller = 0;
    for (let j = 0; j < c; j++) smaller += cnt[j];
    if (smaller === 0) continue;
    let ways = mulMod(smaller, fact[n - i - 1]);
    for (const k of cnt) ways = mulMod(ways, invFact[k]);
    answer = (answer + ways) % MOD;
  }
  return answer;
}
