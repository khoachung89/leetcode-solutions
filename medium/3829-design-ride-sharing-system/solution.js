class RideSharingSystem {
  constructor() {
    this.riders = []; // may hold cancelled riders, skipped lazily
    this.rHead = 0;
    this.drivers = [];
    this.dHead = 0;
    this.waiting = new Set(); // riders still waiting for a match
  }

  /** @param {number} riderId */
  addRider(riderId) {
    this.riders.push(riderId);
    this.waiting.add(riderId);
  }

  /** @param {number} driverId */
  addDriver(driverId) {
    this.drivers.push(driverId);
  }

  /** @return {number[]} */
  matchDriverWithRider() {
    while (this.rHead < this.riders.length && !this.waiting.has(this.riders[this.rHead])) this.rHead++;
    if (this.rHead === this.riders.length || this.dHead === this.drivers.length) return [-1, -1];
    const rider = this.riders[this.rHead++];
    this.waiting.delete(rider);
    return [this.drivers[this.dHead++], rider];
  }

  /** @param {number} riderId */
  cancelRider(riderId) {
    this.waiting.delete(riderId);
  }
}

module.exports = { RideSharingSystem };
