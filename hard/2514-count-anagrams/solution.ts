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

export function countAnagrams(s: string): number {
  const n = s.length;
  const fact: number[] = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mulMod(fact[i - 1], i);
  const invFact: number[] = new Array(n + 1).fill(1);
  invFact[n] = powMod(fact[n], MOD - 2); // Fermat: a^(p-2) is a's inverse mod prime p
  for (let i = n; i > 0; i--) invFact[i - 1] = mulMod(invFact[i], i);

  let answer = 1;
  for (const word of s.split(" ")) {
    // distinct arrangements of one word: len! / prod(count!)
    answer = mulMod(answer, fact[word.length]);
    const counts: number[] = new Array(26).fill(0);
    for (let i = 0; i < word.length; i++) counts[word.charCodeAt(i) - 97]++;
    for (const c of counts) answer = mulMod(answer, invFact[c]);
  }
  return answer;
}
