function powMod(base: number, exp: number, mod: number): number {
  // fast exponentiation; all intermediate values stay below 10^6
  let result = 1 % mod;
  base %= mod;
  while (exp > 0) {
    if (exp & 1) result = (result * base) % mod;
    base = (base * base) % mod;
    exp >>= 1;
  }
  return result;
}

export function getGoodIndices(variables: number[][], target: number): number[] {
  const good: number[] = [];
  for (let i = 0; i < variables.length; i++) {
    const [a, b, c, m] = variables[i];
    const inner = powMod(a, b, 10); // last digit of a^b
    if (powMod(inner, c, m) === target) good.push(i);
  }
  return good;
}
