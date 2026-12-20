class FindSumPairs {
  /**
   * @param {number[]} nums1
   * @param {number[]} nums2
   */
  constructor(nums1, nums2) {
    this.nums1 = nums1; // short array: scanned on every count
    this.nums2 = nums2; // long array: kept as value counts, updated on add
    this.freq = new Map();
    for (const v of nums2) this.freq.set(v, (this.freq.get(v) || 0) + 1);
  }

  /**
   * @param {number} index
   * @param {number} val
   * @return {void}
   */
  add(index, val) {
    const old = this.nums2[index];
    this.freq.set(old, this.freq.get(old) - 1);
    this.nums2[index] = old + val;
    this.freq.set(old + val, (this.freq.get(old + val) || 0) + 1);
  }

  /**
   * @param {number} tot
   * @return {number}
   */
  count(tot) {
    let pairs = 0;
    for (const x of this.nums1) pairs += this.freq.get(tot - x) || 0;
    return pairs;
  }
}

module.exports = { FindSumPairs };
