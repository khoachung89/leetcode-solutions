export class RecentCounter {
  private calls: number[] = []; // times of pings, oldest first
  private head = 0; // index of the oldest ping still in the window

  ping(t: number): number {
    this.calls.push(t);
    // times arrive increasing, so stale ones sit at the front
    while (this.calls[this.head] < t - 3000) this.head++;
    return this.calls.length - this.head;
  }
}
