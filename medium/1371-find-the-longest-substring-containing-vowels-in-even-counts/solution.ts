export function findTheLongestSubstring(s: string): number {
  const bit: Record<string, number> = { a: 1, e: 2, i: 4, o: 8, u: 16 };
  // first[mask] = earliest prefix length whose vowel parities equal mask.
  const first: number[] = new Array(32).fill(-1);
  first[0] = 0;
  let mask = 0, best = 0;
  for (let i = 1; i <= s.length; i++) {
    mask ^= bit[s[i - 1]] || 0;
    if (first[mask] === -1) first[mask] = i;
    // Same parity at both ends: every vowel occurs an even number of times between them.
    else best = Math.max(best, i - first[mask]);
  }
  return best;
}
