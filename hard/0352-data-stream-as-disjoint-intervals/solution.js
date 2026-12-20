class SummaryRanges {
  constructor() {
    // Disjoint intervals [start, end] sorted by start; no two of them touch.
    this.iv = [];
  }

  /**
   * @param {number} value
   * @return {void}
   */
  addNum(value) {
    const iv = this.iv;
    // i = first interval starting after value (binary search).
    let lo = 0;
    let hi = iv.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (iv[mid][0] <= value) lo = mid + 1;
      else hi = mid;
    }
    const i = lo;
    const left = i - 1;
    if (left >= 0 && iv[left][1] >= value) return; // already covered
    const joinLeft = left >= 0 && iv[left][1] === value - 1;
    const joinRight = i < iv.length && iv[i][0] === value + 1;
    if (joinLeft && joinRight) {
      // value bridges two intervals
      iv[left][1] = iv[i][1];
      iv.splice(i, 1);
    } else if (joinLeft) iv[left][1] = value;
    else if (joinRight) iv[i][0] = value;
    else iv.splice(i, 0, [value, value]);
  }

  /** @return {number[][]} */
  getIntervals() {
    return this.iv.map(([s, e]) => [s, e]);
  }
}

module.exports = { SummaryRanges };
