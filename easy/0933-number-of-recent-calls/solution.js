class RecentCounter {
  constructor() {
    this.calls = []; // times of pings, oldest first
    this.head = 0; // index of the oldest ping still in the window
  }

  /**
   * @param {number} t
   * @return {number}
   */
  ping(t) {
    this.calls.push(t);
    // times arrive increasing, so stale ones sit at the front
    while (this.calls[this.head] < t - 3000) this.head++;
    return this.calls.length - this.head;
  }
}

module.exports = { RecentCounter };
