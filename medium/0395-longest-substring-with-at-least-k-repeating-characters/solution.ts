export function longestSubstring(s: string, k: number): number {
  // Longest valid substring inside s[lo, hi).
  const solve = (lo: number, hi: number): number => {
    if (hi - lo < k) return 0;
    const count = new Array<number>(26).fill(0);
    for (let i = lo; i < hi; i++) count[s.charCodeAt(i) - 97]++;
    let best = 0, start = lo, split = false;
    for (let i = lo; i < hi; i++) {
      // A letter that occurs fewer than k times here can never be inside
      // an answer, so it cuts the range into independent pieces.
      if (count[s.charCodeAt(i) - 97] < k) {
        split = true;
        best = Math.max(best, solve(start, i));
        start = i + 1;
      }
    }
    if (!split) return hi - lo;
    return Math.max(best, solve(start, hi));
  };
  return solve(0, s.length);
}
