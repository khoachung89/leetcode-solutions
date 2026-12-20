export function queryString(s: string, n: number): boolean {
  // Collect every value in 1..n that some substring (starting with '1') spells.
  const found = new Set<number>();
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "0") continue; // leading zeros give no new numbers
    let value = 0;
    for (let j = i; j < Math.min(i + 30, s.length); j++) {
      value = value * 2 + (s[j] === "1" ? 1 : 0);
      if (value > n) break;
      found.add(value);
    }
  }
  return found.size === n;
}
