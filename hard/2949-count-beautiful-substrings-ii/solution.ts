export function beautifulSubstrings(s: string, k: number): number {
  let d = 1;
  while ((d * d) % k !== 0) d++;
  const step = 2 * d;
  const seen = new Map<number, number>(); // key balance * step + (i mod step) -> count
  const n = s.length;
  const keyOf = (bal: number, r: number): number => (bal + n) * step + r;
  seen.set(keyOf(0, 0), 1);
  let balance = 0;
  let total = 0;
  for (let i = 1; i <= n; i++) {
    balance += "aeiou".includes(s[i - 1]) ? 1 : -1;
    const key = keyOf(balance, i % step);
    const c = seen.get(key) ?? 0;
    total += c;
    seen.set(key, c + 1);
  }
  return total;
}
