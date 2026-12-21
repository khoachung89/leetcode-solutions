export class Router {
  private limit: number;
  private queue: number[][] = []; // packets in arrival order; qHead marks the oldest one still stored
  private qHead = 0;
  private seen = new Set<string>(); // "source,destination,timestamp" currently stored
  private times = new Map<number, number[]>(); // destination -> timestamps (append only)
  private head = new Map<number, number>(); // destination -> index of its first stored timestamp

  constructor(memoryLimit: number) {
    this.limit = memoryLimit;
  }

  private popOldest(): number[] {
    const p = this.queue[this.qHead++];
    this.seen.delete(p.join(","));
    this.head.set(p[1], this.head.get(p[1])! + 1); // FIFO per destination too
    return p;
  }

  addPacket(source: number, destination: number, timestamp: number): boolean {
    const key = source + "," + destination + "," + timestamp;
    if (this.seen.has(key)) return false;
    if (this.queue.length - this.qHead === this.limit) this.popOldest();
    this.queue.push([source, destination, timestamp]);
    this.seen.add(key);
    if (!this.times.has(destination)) {
      this.times.set(destination, []);
      this.head.set(destination, 0);
    }
    this.times.get(destination)!.push(timestamp);
    return true;
  }

  forwardPacket(): number[] {
    if (this.qHead === this.queue.length) return [];
    return this.popOldest();
  }

  getCount(destination: number, startTime: number, endTime: number): number {
    const arr = this.times.get(destination);
    if (!arr) return 0;
    const lo = this.head.get(destination)!;
    // first index in [lo, arr.length) whose value passes the test
    const firstWhere = (ok: (v: number) => boolean): number => {
      let a = lo, b = arr.length;
      while (a < b) {
        const mid = (a + b) >> 1;
        if (ok(arr[mid])) b = mid;
        else a = mid + 1;
      }
      return a;
    };
    return firstWhere((v) => v > endTime) - firstWhere((v) => v >= startTime);
  }
}
