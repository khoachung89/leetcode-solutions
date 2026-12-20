export function mergeAlternately(word1: string, word2: string): string {
  const out: string[] = [];
  const n = Math.max(word1.length, word2.length);
  for (let i = 0; i < n; i++) {
    if (i < word1.length) out.push(word1[i]);
    if (i < word2.length) out.push(word2[i]);
  }
  return out.join("");
}
