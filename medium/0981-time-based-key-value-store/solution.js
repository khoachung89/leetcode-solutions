class TimeMap {
  constructor() {
    // key -> { times, vals }: timestamps strictly increasing, as set calls guarantee
    this.store = new Map();
  }

  /**
   * @param {string} key
   * @param {string} value
   * @param {number} timestamp
   * @return {void}
   */
  set(key, value, timestamp) {
    let entry = this.store.get(key);
    if (!entry) {
      entry = { times: [], vals: [] };
      this.store.set(key, entry);
    }
    entry.times.push(timestamp);
    entry.vals.push(value);
  }

  /**
   * @param {string} key
   * @param {number} timestamp
   * @return {string}
   */
  get(key, timestamp) {
    const entry = this.store.get(key);
    if (!entry) return "";
    // Binary search for the last stored timestamp <= timestamp.
    let lo = 0;
    let hi = entry.times.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (entry.times[mid] <= timestamp) lo = mid + 1;
      else hi = mid;
    }
    return lo > 0 ? entry.vals[lo - 1] : "";
  }
}

module.exports = { TimeMap };
