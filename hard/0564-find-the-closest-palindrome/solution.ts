export function nearestPalindromic(n: string): string {
  // n can have 18 digits, beyond Number's exact range: work in BigInt.
  const length = n.length;
  const num = BigInt(n);
  // Palindromes with one digit fewer (99...9) or one digit more (100...001).
  const candidates: bigint[] = [BigInt(10) ** BigInt(length - 1) - BigInt(1), BigInt(10) ** BigInt(length) + BigInt(1)];
  // Mirror the left half, after changing it by -1, 0 or +1.
  const half = BigInt(n.slice(0, Math.floor((length + 1) / 2)));
  for (const h of [half - BigInt(1), half, half + BigInt(1)]) {
    const left = h.toString();
    const mirrored = length % 2 === 0 ? left : left.slice(0, -1);
    const pal = left + mirrored.split("").reverse().join("");
    if (pal.length === length) candidates.push(BigInt(pal)); // other lengths are covered above
  }
  const zero = BigInt(0);
  const abs = (x: bigint): bigint => (x < zero ? -x : x);
  let best = BigInt(-1);
  for (const p of candidates) {
    if (p === num) continue; // the answer may not be n itself
    // Closest first; on a tie the smaller one.
    if (best < zero || abs(p - num) < abs(best - num) || (abs(p - num) === abs(best - num) && p < best)) {
      best = p;
    }
  }
  return best.toString();
}
