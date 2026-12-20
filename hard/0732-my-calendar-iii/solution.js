class MyCalendarThree {
  constructor() {
    // Sweep line: delta[t] = bookings starting at t minus bookings ending at t,
    // with the times t kept sorted in `times`.
    this.times = [];
    this.delta = new Map();
  }

  add(t, d) {
    if (!this.delta.has(t)) {
      let lo = 0;
      let hi = this.times.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (this.times[mid] < t) lo = mid + 1;
        else hi = mid;
      }
      this.times.splice(lo, 0, t);
      this.delta.set(t, 0);
    }
    this.delta.set(t, this.delta.get(t) + d);
  }

  /**
   * @param {number} startTime
   * @param {number} endTime
   * @return {number}
   */
  book(startTime, endTime) {
    this.add(startTime, 1);
    this.add(endTime, -1);
    // Walk the times in order: the running sum is how many bookings cover that moment.
    let best = 0;
    let running = 0;
    for (const t of this.times) {
      running += this.delta.get(t);
      best = Math.max(best, running);
    }
    return best;
  }
}

module.exports = { MyCalendarThree };
