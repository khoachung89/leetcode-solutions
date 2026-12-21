export function getLongestSubsequence(words: string[], groups: number[]): string[] {
  // Take the first word of every run of equal neighbouring groups.
  const result: string[] = [];
  for (let i = 0; i < words.length; i++) {
    if (i === 0 || groups[i] !== groups[i - 1]) result.push(words[i]);
  }
  return result;
}
