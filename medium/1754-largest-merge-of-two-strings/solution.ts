export function largestMerge(word1: string, word2: string): string {
  let i = 0, j = 0;
  const out: string[] = [];
  while (i < word1.length && j < word2.length) {
    // compare the whole remaining suffixes, not just the first letters
    if (word1.slice(i) > word2.slice(j)) out.push(word1[i++]);
    else out.push(word2[j++]);
  }
  return out.join("") + word1.slice(i) + word2.slice(j);
}
