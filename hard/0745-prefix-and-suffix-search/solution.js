class WordFilter {
  /**
   * @param {string[]} words
   */
  constructor(words) {
    // Every (prefix, suffix) pair of every word maps to the largest index.
    this.index = new Map();
    words.forEach((w, i) => {
      for (let p = 0; p <= w.length; p++) {
        const pre = w.slice(0, p);
        for (let s = 0; s <= w.length; s++) this.index.set(pre + "#" + w.slice(s), i);
      }
    });
  }

  /**
   * @param {string} pref
   * @param {string} suff
   * @return {number}
   */
  f(pref, suff) {
    const i = this.index.get(pref + "#" + suff);
    return i === undefined ? -1 : i;
  }
}

module.exports = { WordFilter };
