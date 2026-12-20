class CombinationIterator {
  /**
   * @param {string} characters
   * @param {number} combinationLength
   */
  constructor(characters, combinationLength) {
    this.chars = characters;
    this.k = combinationLength;
    // idx holds the positions of the next combination to return (always increasing).
    this.idx = Array.from({ length: combinationLength }, (_, i) => i);
    this.hasMore = combinationLength <= characters.length;
  }

  /** @return {string} */
  next() {
    const result = this.idx.map((i) => this.chars[i]).join("");
    this.advance();
    return result;
  }

  /** @return {boolean} */
  hasNext() {
    return this.hasMore;
  }

  advance() {
    const n = this.chars.length;
    const k = this.k;
    const idx = this.idx;
    // Find the rightmost position that can still move right.
    let i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) {
      this.hasMore = false; // that was the last combination
      return;
    }
    idx[i]++;
    for (let j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1; // restart as low as possible
  }
}

module.exports = { CombinationIterator };
