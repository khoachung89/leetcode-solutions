export class ExamTracker {
  private times: number[] = [];
  private prefix: number[] = [0]; // prefix[i] = sum of the first i scores

  record(time: number, score: number): void {
    // times arrive in increasing order, so both lists stay sorted
    this.times.push(time);
    this.prefix.push(this.prefix[this.prefix.length - 1] + score);
  }

  totalScore(startTime: number, endTime: number): number {
    const lo = this.firstAbove(startTime - 1); // first exam at or after startTime
    const hi = this.firstAbove(endTime); // first exam after endTime
    return lo < hi ? this.prefix[hi] - this.prefix[lo] : 0;
  }

  // index of the first recorded time greater than t
  private firstAbove(t: number): number {
    let lo = 0, hi = this.times.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.times[mid] <= t) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
}
