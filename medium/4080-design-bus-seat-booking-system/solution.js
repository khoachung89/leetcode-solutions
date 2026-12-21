class BusBooking {
  /**
   * @param {number} n
   */
  constructor(n) {
    // cost[row * 4 + seat] = cost paid when the seat was booked, 0 if free
    this.cost = new Int8Array((n + 1) * 4);
    this.total = 0;
    this.booked = 0;
  }

  /**
   * @param {string} seat
   * @return {void}
   */
  toggle(seat) {
    const col = seat.charCodeAt(0) - 65; // A=0, B=1, C=2, D=3
    const row = parseInt(seat.slice(1), 10);
    const idx = row * 4 + col;
    if (this.cost[idx]) {
      this.total -= this.cost[idx];
      this.cost[idx] = 0;
      this.booked--;
      return;
    }
    let c = 1;
    if (col === 0 && this.cost[row * 4 + 1]) c = 3;
    else if (col === 3 && this.cost[row * 4 + 2]) c = 3;
    this.cost[idx] = c;
    this.total += c;
    this.booked++;
  }

  /**
   * @return {number}
   */
  getTotalTime() {
    return this.total;
  }

  /**
   * @return {number}
   */
  getMinTime() {
    // book every window seat before its middle neighbour: each seat costs 1
    return this.booked;
  }
}

module.exports = { BusBooking };
