export function countPrefixes(words: string[], s: string): number {
  let count = 0;
  for (const w of words) if (s.startsWith(w)) count++;
  return count;
}
