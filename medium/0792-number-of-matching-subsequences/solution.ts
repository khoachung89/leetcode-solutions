export function numMatchingSubseq(s: string, words: string[]): number {
  // waiting[c] holds [word index, position] for words whose next needed letter is c
  const waiting: [number, number][][] = Array.from({ length: 26 }, () => []);
  words.forEach((w, i) => waiting[w.charCodeAt(0) - 97].push([i, 0]));
  let count = 0;
  for (let k = 0; k < s.length; k++) {
    const c = s.charCodeAt(k) - 97;
    const bucket = waiting[c];
    waiting[c] = [];
    for (const [i, p] of bucket) {
      const pos = p + 1;
      if (pos === words[i].length) count++;
      else waiting[words[i].charCodeAt(pos) - 97].push([i, pos]);
    }
  }
  return count;
}
