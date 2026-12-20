export class MyCalendarTwo {
  private booked: [number, number][] = []; // every accepted booking [start, end)
  private overlaps: [number, number][] = []; // stretches that are already booked twice

  book(startTime: number, endTime: number): boolean {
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
