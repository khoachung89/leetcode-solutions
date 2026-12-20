export function maxProduct(s: string): number {
  const n = s.length;
  const size = 1 << n;
  const full = size - 1;
  const palLen: number[] = new Array(size).fill(0); // subsequence length if palindrome, else 0
  for (let mask = 1; mask < size; mask++) {
    const idx: number[] = [];
    for (let i = 0; i < n; i++) if ((mask >> i) & 1) idx.push(i);
    let lo = 0, hi = idx.length - 1;
    while (lo < hi && s[idx[lo]] === s[idx[hi]]) { lo++; hi--; }
    if (lo >= hi) palLen[mask] = idx.length;
  }
  // best[mask] = longest palindromic subsequence using only positions inside mask
  const best = palLen.slice();
  for (let mask = 1; mask < size; mask++) {
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) best[mask] = Math.max(best[mask], best[mask ^ (1 << i)]);
    }
  }
  let ans = 0;
  for (let mask = 1; mask < size; mask++) {
    if (palLen[mask]) ans = Math.max(ans, palLen[mask] * best[full ^ mask]);
  }
  return ans;
}
