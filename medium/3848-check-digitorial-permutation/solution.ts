export function isDigitorialPermutation(n: number): boolean {
  const fact = [1];
  for (let d = 1; d <= 9; d++) fact.push(fact[d - 1] * d);
  const digits = String(n);
  let total = 0;
  for (const c of digits) total += fact[c.charCodeAt(0) - 48];
  // every arrangement has the same factorial sum, so the only candidate is `total`
  const key = (str: string): string => str.split("").sort().join("");
  return key(String(total)) === key(digits);
}
