export function longestPalindrome(s: string, t: string): number {
  const n = s.length, m = t.length;
  const startS: number[] = new Array(n + 1).fill(0); // longest palindrome in s starting at i
  const endT: number[] = new Array(m).fill(0); // longest palindrome in t ending at j
  const expand = (text: string, lo: number, hi: number, onFound: (lo: number, hi: number) => void): void => {
    while (lo >= 0 && hi < text.length && text[lo] === text[hi]) {
      onFound(lo, hi);
      lo--;
      hi++;
    }
  };
  const markS = (lo: number, hi: number) => { startS[lo] = Math.max(startS[lo], hi - lo + 1); };
  const markT = (lo: number, hi: number) => { endT[hi] = Math.max(endT[hi], hi - lo + 1); };
  for (let c = 0; c < n; c++) {
    expand(s, c, c, markS);
    expand(s, c, c + 1, markS);
  }
  for (let c = 0; c < m; c++) {
    expand(t, c, c, markT);
    expand(t, c, c + 1, markT);
  }

  let best = Math.max(0, ...startS, ...endT);
  // match[i][j] = longest k with s[i..i+k-1] equal to t[j-k+1..j] reversed
  const match: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = 0; j < m; j++) {
      if (s[i] !== t[j]) continue;
      const k = 1 + (j > 0 ? match[i + 1][j - 1] : 0);
      match[i][j] = k;
      // the mirrored halves, plus a palindrome right after them in s or right before them in t
      const middle = Math.max(startS[i + k], j - k >= 0 ? endT[j - k] : 0);
      best = Math.max(best, 2 * k + middle);
    }
  }
  return best;
}
