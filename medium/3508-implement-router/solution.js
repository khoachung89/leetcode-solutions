class Router {
  /**
   * @param {number} memoryLimit
   */
  constructor(memoryLimit) {
    this.limit = memoryLimit;
    this.queue = []; // packets in arrival order; qHead marks the oldest one still stored
    this.qHead = 0;
    this.seen = new Set(); // "source,destination,timestamp" currently stored
    this.times = new Map(); // destination -> timestamps (append only)
    this.head = new Map(); // destination -> index of its first stored timestamp
  }

  popOldest() {
    const p = this.queue[this.qHead++];
    this.seen.delete(p.join(","));
    this.head.set(p[1], this.head.get(p[1]) + 1); // FIFO per destination too
    return p;
  }

  /**
   * @param {number} source
   * @param {number} destination
   * @param {number} timestamp
   * @return {boolean}
   */
  addPacket(source, destination, timestamp) {
    const key = source + "," + destination + "," + timestamp;
    if (this.seen.has(key)) return false;
    if (this.queue.length - this.qHead === this.limit) this.popOldest();
    this.queue.push([source, destination, timestamp]);
    this.seen.add(key);
    if (!this.times.has(destination)) {
      this.times.set(destination, []);
      this.head.set(destination, 0);
    }
    this.times.get(destination).push(timestamp);
    return true;
  }

  /**
   * @return {number[]}
   */
  forwardPacket() {
    if (this.qHead === this.queue.length) return [];
    return this.popOldest();
  }

  /**
   * @param {number} destination
   * @param {number} startTime
   * @param {number} endTime
   * @return {number}
   */
  getCount(destination, startTime, endTime) {
    if (!this.times.has(destination)) return 0;
    const arr = this.times.get(destination);
    const lo = this.head.get(destination);
    // first index in [lo, arr.length) whose value passes the test
    const firstWhere = (ok) => {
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

module.exports = { Router };
