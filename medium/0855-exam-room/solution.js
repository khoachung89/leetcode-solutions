class ExamRoom {
  /**
   * @param {number} n
   */
  constructor(n) {
    this.n = n;
    this.taken = []; // occupied seats, sorted
  }

  /**
   * @return {number}
   */
  seat() {
    const t = this.taken;
    let seat = 0;
    let at = 0; // where seat goes in the sorted list
    if (t.length > 0) {
      // candidate 1: the first seat (distance to the first student)
      let best = t[0];
      // candidate 2: the middle of each gap; strict > keeps the lowest seat on ties
      for (let k = 0; k + 1 < t.length; k++) {
        const d = Math.floor((t[k + 1] - t[k]) / 2);
        if (d > best) {
          best = d;
          seat = t[k] + d;
          at = k + 1;
        }
      }
      // candidate 3: the last seat
      if (this.n - 1 - t[t.length - 1] > best) {
        seat = this.n - 1;
        at = t.length;
      }
    }
    t.splice(at, 0, seat);
    return seat;
  }

  /**
   * @param {number} p
   * @return {void}
   */
  leave(p) {
    const t = this.taken;
    let lo = 0;
    let hi = t.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (t[mid] < p) lo = mid + 1;
      else hi = mid;
    }
    t.splice(lo, 1);
  }
}

module.exports = { ExamRoom };
