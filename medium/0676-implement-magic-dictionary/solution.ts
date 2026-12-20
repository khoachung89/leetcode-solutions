// Count every wildcard pattern (one letter replaced by '*') over the dictionary's words.
// A search word matches if some pattern of it is shared by a dictionary word other than itself.
export class MagicDictionary {
  private patterns = new Map<string, number>(); // pattern -> number of distinct words that produce it
  private words = new Set<string>();

  buildDict(dictionary: string[]): void {
    for (const w of dictionary) {
      if (this.words.has(w)) continue;
      this.words.add(w);
      for (let i = 0; i < w.length; i++) {
        const p = w.slice(0, i) + "*" + w.slice(i + 1);
        this.patterns.set(p, (this.patterns.get(p) ?? 0) + 1);
      }
    }
  }

  search(searchWord: string): boolean {
    const own = this.words.has(searchWord) ? 1 : 0; // the word itself matches every one of its patterns
    for (let i = 0; i < searchWord.length; i++) {
      const p = searchWord.slice(0, i) + "*" + searchWord.slice(i + 1);
      if ((this.patterns.get(p) ?? 0) > own) return true;
    }
    return false;
  }
}
