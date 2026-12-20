export function checkAlmostEquivalent(word1: string, word2: string): boolean {
  const diff: number[] = new Array(26).fill(0); // count in word1 minus count in word2, per letter
  for (const ch of word1) diff[ch.charCodeAt(0) - 97]++;
  for (const ch of word2) diff[ch.charCodeAt(0) - 97]--;
  return diff.every((d) => Math.abs(d) <= 3);
}
