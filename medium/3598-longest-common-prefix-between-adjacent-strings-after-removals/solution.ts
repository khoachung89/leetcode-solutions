export function longestCommonPrefix(words: string[]): number[] {
  const n = words.length;
  const lcp = (a: string, b: string): number => {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return i;
  };
  const pairs: number[] = [];
  for (let i = 0; i + 1 < n; i++) pairs.push(lcp(words[i], words[i + 1]));
  // prefix[i]: best of pairs[0..i-1]; suffix[i]: best of pairs[i..]
  const prefix = new Array<number>(n).fill(0);
  for (let i = 1; i < n; i++) prefix[i] = Math.max(prefix[i - 1], pairs[i - 1]);
  const suffix = new Array<number>(n + 1).fill(0);
  for (let i = n - 2; i >= 0; i--) suffix[i] = Math.max(suffix[i + 1], pairs[i]);
  const ans: number[] = [];
  for (let i = 0; i < n; i++) {
    let best = 0;
    if (i >= 2) best = prefix[i - 1]; // pairs fully left of i
    if (i + 1 < n) best = Math.max(best, suffix[i + 1]); // pairs fully right of i
    if (i > 0 && i < n - 1) best = Math.max(best, lcp(words[i - 1], words[i + 1])); // the new pair across the gap
    ans.push(best);
  }
  return ans;
}
