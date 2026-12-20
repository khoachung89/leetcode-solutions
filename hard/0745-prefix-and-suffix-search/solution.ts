export class WordFilter {
  private index = new Map<string, number>();

  constructor(words: string[]) {
    // Every (prefix, suffix) pair of every word maps to the largest index.
    words.forEach((w, i) => {
      for (let p = 0; p <= w.length; p++) {
        const pre = w.slice(0, p);
        for (let s = 0; s <= w.length; s++) this.index.set(pre + "#" + w.slice(s), i);
      }
    });
  }

  f(pref: string, suff: string): number {
    const i = this.index.get(pref + "#" + suff);
    return i === undefined ? -1 : i;
  }
}
