export class MyCalendar {
  // Booked intervals [start, end), sorted by start and pairwise disjoint.
  private starts: number[] = [];
  private ends: number[] = [];

  book(startTime: number, endTime: number): boolean {
    // i = number of bookings that start at or before startTime
    let lo = 0;
    let hi = this.starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.starts[mid] <= startTime) lo = mid + 1;
      else hi = mid;
    }
    const i = lo;
    if (i > 0 && this.ends[i - 1] > startTime) return false; // the previous booking runs into the new one
    if (i < this.starts.length && this.starts[i] < endTime) return false; // the next one starts too early
    this.starts.splice(i, 0, startTime);
    this.ends.splice(i, 0, endTime);
    return true;
  }
}
