class ExamTracker {
  constructor() {
    this.times = [];
    this.prefix = [0]; // prefix[i] = sum of the first i scores
  }

  /**
   * @param {number} time
   * @param {number} score
   * @return {void}
   */
  record(time, score) {
    // times arrive in increasing order, so both lists stay sorted
    this.times.push(time);
    this.prefix.push(this.prefix[this.prefix.length - 1] + score);
  }

  /**
   * @param {number} startTime
   * @param {number} endTime
   * @return {number}
   */
  totalScore(startTime, endTime) {
    const lo = this.firstAbove(startTime - 1); // first exam at or after startTime
    const hi = this.firstAbove(endTime); // first exam after endTime
    return lo < hi ? this.prefix[hi] - this.prefix[lo] : 0;
  }

  // index of the first recorded time greater than t
  firstAbove(t) {
    let lo = 0, hi = this.times.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.times[mid] <= t) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
}

module.exports = { ExamTracker };
