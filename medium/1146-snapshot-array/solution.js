class SnapshotArray {
  /**
   * @param {number} length
   */
  constructor(length) {
    // For each index, the snap ids at which it changed and the values it took,
    // both in increasing snap order. Every index starts at 0 in snap 0.
    this.snaps = Array.from({ length }, () => [0]);
    this.values = Array.from({ length }, () => [0]);
    this.snapId = 0;
  }

  /**
   * @param {number} index
   * @param {number} val
   * @return {void}
   */
  set(index, val) {
    const snaps = this.snaps[index];
    const values = this.values[index];
    if (snaps[snaps.length - 1] === this.snapId) {
      values[values.length - 1] = val; // several writes in one snap: keep the last
    } else {
      snaps.push(this.snapId);
      values.push(val);
    }
  }

  /**
   * @return {number}
   */
  snap() {
    return this.snapId++;
  }

  /**
   * @param {number} index
   * @param {number} snapId
   * @return {number}
   */
  get(index, snapId) {
    // Last change made at or before snapId: binary search for the last snap <= snapId.
    const snaps = this.snaps[index];
    let lo = 0;
    let hi = snaps.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (snaps[mid] <= snapId) lo = mid;
      else hi = mid - 1;
    }
    return this.values[index][lo];
  }
}

module.exports = { SnapshotArray };
