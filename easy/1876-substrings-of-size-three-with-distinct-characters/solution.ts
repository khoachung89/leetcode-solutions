export function countGoodSubstrings(s: string): number {
  let count = 0;
  for (let i = 2; i < s.length; i++) {
    const a = s[i - 2], b = s[i - 1], c = s[i];
    if (a !== b && b !== c && a !== c) count++;
  }
  return count;
}
