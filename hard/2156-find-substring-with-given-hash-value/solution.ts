export function subStrHash(s: string, power: number, modulo: number, k: number, hashValue: number): string {
  // Products reach 1e18, beyond exact doubles, so use BigInt.
  const n = s.length;
  const p = BigInt(power);
  const m = BigInt(modulo);
  const target = BigInt(hashValue);
  let pk = 1n; // weight of the character that leaves the window
  for (let j = 0; j < k; j++) pk = (pk * p) % m;
  let h = 0n;
  let best = n - k;
  // Slide the window from right to left.
  for (let i = n - 1; i >= 0; i--) {
    h = (h * p + BigInt(s.charCodeAt(i) - 96)) % m;
    if (i + k < n) {
      h = (((h - BigInt(s.charCodeAt(i + k) - 96) * pk) % m) + m) % m;
    }
    if (i + k <= n && h === target) best = i;
  }
  return s.substring(best, best + k);
}
