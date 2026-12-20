class MyCalendarTwo {
  constructor() {
    this.booked = []; // every accepted booking [start, end)
    this.overlaps = []; // stretches that are already booked twice
  }

  /**
   * @param {number} startTime
   * @param {number} endTime
   * @return {boolean}
   */
  book(startTime, endTime) {
    // A third booking is created exactly when the new one meets a double-booked stretch.
    for (const [s, e] of this.overlaps) {
      if (s < endTime && startTime < e) return false;
    }
    // Accept: every overlap with an earlier booking becomes a new double-booked stretch.
    for (const [s, e] of this.booked) {
      const lo = Math.max(s, startTime);
      const hi = Math.min(e, endTime);
      if (lo < hi) this.overlaps.push([lo, hi]);
    }
    this.booked.push([startTime, endTime]);
    return true;
  }
}

module.exports = { MyCalendarTwo };
