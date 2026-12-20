class Solution {
  /**
   * @param {number[][]} rects
   */
  constructor(rects) {
    this.rects = rects;
    // prefix[i] = integer points in rects[0..i]; a rectangle's weight is its point count, not its area.
    this.prefix = [];
    let total = 0;
    for (const [a, b, x, y] of rects) {
      total += (x - a + 1) * (y - b + 1);
      this.prefix.push(total);
    }
  }

  /** @return {number[]} */
  pick() {
    const k = Math.floor(Math.random() * this.prefix[this.prefix.length - 1]); // one ticket per point, 0-based
    // Binary search: first rectangle whose running count passes k.
    let lo = 0;
    let hi = this.prefix.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.prefix[mid] > k) hi = mid;
      else lo = mid + 1;
    }
    const [a, b, x] = this.rects[lo];
    const offset = k - (lo ? this.prefix[lo - 1] : 0); // the ticket's rank inside that rectangle
    const width = x - a + 1;
    return [a + (offset % width), b + Math.floor(offset / width)];
  }
}

module.exports = { Solution };
