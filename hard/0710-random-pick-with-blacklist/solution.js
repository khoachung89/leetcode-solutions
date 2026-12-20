class Solution {
  /**
   * @param {number} n
   * @param {number[]} blacklist
   */
  constructor(n, blacklist) {
    // Draw from the first `bound` numbers only; a blacklisted number below `bound`
    // is sent to an allowed number in the tail bound .. n-1.
    this.bound = n - blacklist.length;
    const black = new Set(blacklist);
    this.remap = new Map();
    let tail = n - 1;
    for (const b of blacklist) {
      if (b < this.bound) {
        while (black.has(tail)) tail--;
        this.remap.set(b, tail);
        tail--;
      }
    }
  }

  /** @return {number} */
  pick() {
    const x = Math.floor(Math.random() * this.bound);
    return this.remap.has(x) ? this.remap.get(x) : x;
  }
}

module.exports = { Solution };
