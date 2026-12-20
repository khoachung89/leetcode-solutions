function counts(word: string): number[] {
  const c = new Array<number>(26).fill(0);
  for (let i = 0; i < word.length; i++) c[word.charCodeAt(i) - 97]++;
  return c;
}

export function wordSubsets(words1: string[], words2: string[]): string[] {
  // need[c] = the most copies of letter c that any single word of words2 asks for
  const need = new Array<number>(26).fill(0);
  for (const w of words2) {
    const c = counts(w);
    for (let i = 0; i < 26; i++) need[i] = Math.max(need[i], c[i]);
  }
  const result: string[] = [];
  for (const w of words1) {
    const have = counts(w);
    let ok = true;
    for (let i = 0; i < 26 && ok; i++) if (have[i] < need[i]) ok = false;
    if (ok) result.push(w);
  }
  return result;
}
