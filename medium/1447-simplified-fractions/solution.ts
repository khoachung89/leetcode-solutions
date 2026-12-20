function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function simplifiedFractions(n: number): string[] {
  const result: string[] = [];
  // A fraction a/b is already in lowest terms exactly when gcd(a, b) == 1.
  for (let b = 2; b <= n; b++) {
    for (let a = 1; a < b; a++) {
      if (gcd(a, b) === 1) result.push(`${a}/${b}`);
    }
  }
  return result;
}
