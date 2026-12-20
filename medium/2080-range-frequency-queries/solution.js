class RangeFreqQuery {
  /**
   * @param {number[]} arr
   */
  constructor(arr) {
    // value -> sorted list of the indexes where it occurs
    this.pos = new Map();
    arr.forEach((x, i) => {
      if (!this.pos.has(x)) this.pos.set(x, []);
      this.pos.get(x).push(i);
    });
  }

  /**
   * @param {number} left
   * @param {number} right
   * @param {number} value
   * @return {number}
   */
  query(left, right, value) {
    const idx = this.pos.get(value);
    if (!idx) return 0;
    return lowerBound(idx, right + 1) - lowerBound(idx, left);
  }
}

// first position in sorted a whose item is >= target
function lowerBound(a, target) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

module.exports = { RangeFreqQuery };
