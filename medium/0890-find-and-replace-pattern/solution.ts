export function findAndReplacePattern(words: string[], pattern: string): string[] {
  const matches = (word: string): boolean => {
    // A valid letter mapping is a bijection: check both directions.
    const fwd = new Map<string, string>(), back = new Map<string, string>();
    for (let i = 0; i < word.length; i++) {
      const w = word[i], p = pattern[i];
      if (!fwd.has(w)) fwd.set(w, p);
      if (!back.has(p)) back.set(p, w);
      if (fwd.get(w) !== p || back.get(p) !== w) return false;
    }
    return true;
  };
  return words.filter((w) => w.length === pattern.length && matches(w));
}
