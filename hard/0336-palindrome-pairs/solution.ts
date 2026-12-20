export function palindromePairs(words: string[]): number[][] {
  const index = new Map<string, number>(); // reversed word -> index
  words.forEach((w, i) => index.set([...w].reverse().join(""), i));

  const isPal = (s: string, lo: number, hi: number): boolean => {
    // s[lo, hi) is a palindrome
    for (hi--; lo < hi; lo++, hi--) if (s[lo] !== s[hi]) return false;
    return true;
  };

  const res: number[][] = [];
  words.forEach((w, i) => {
    const len = w.length;
    for (let cut = 0; cut <= len; cut++) {
      // words[j] + w is a palindrome when prefix is one and words[j] == reverse(suffix).
      if (isPal(w, 0, cut)) {
        const j = index.get(w.slice(cut));
        if (j !== undefined && j !== i) res.push([j, i]);
      }
      // w + words[j] is a palindrome when suffix is one and words[j] == reverse(prefix).
      // cut == len is skipped: that pair is found from the other word at cut 0.
      if (cut < len && isPal(w, cut, len)) {
        const j = index.get(w.slice(0, cut));
        if (j !== undefined && j !== i) res.push([i, j]);
      }
    }
  });
  return res;
}
