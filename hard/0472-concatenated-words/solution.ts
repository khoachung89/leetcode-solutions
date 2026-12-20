function canBuild(word: string, known: Set<string>): boolean {
  if (known.size === 0) return false;
  const n = word.length;
  const ok = new Array<boolean>(n + 1).fill(false); // ok[i]: word.slice(0, i) splits into known words
  ok[0] = true;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (ok[j] && known.has(word.slice(j, i))) {
        ok[i] = true;
        break;
      }
    }
  }
  return ok[n];
}

export function findAllConcatenatedWordsInADict(words: string[]): string[] {
  // Short to long: a concatenated word is built only from strictly shorter words.
  const sorted = [...words].sort((a, b) => a.length - b.length);
  const known = new Set<string>();
  const result: string[] = [];
  for (const word of sorted) {
    if (word.length > 0 && canBuild(word, known)) result.push(word);
    known.add(word);
  }
  return result;
}
