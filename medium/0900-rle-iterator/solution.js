class RLEIterator {
  /**
   * @param {number[]} encoding
   */
  constructor(encoding) {
    this.enc = [...encoding]; // pairs (count, value); counts are used up in place
    this.i = 0; // index of the current pair's count
  }

  /**
   * @param {number} n
   * @return {number}
   */
  next(n) {
    while (this.i < this.enc.length) {
      if (this.enc[this.i] >= n) {
        this.enc[this.i] -= n; // the n-th element falls inside this run
        return this.enc[this.i + 1];
      }
      n -= this.enc[this.i]; // skip the whole run
      this.i += 2;
    }
    return -1;
  }
}

module.exports = { RLEIterator };
