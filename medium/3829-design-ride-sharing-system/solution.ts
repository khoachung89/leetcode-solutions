export class RideSharingSystem {
  private riders: number[] = []; // may hold cancelled riders, skipped lazily
  private rHead = 0;
  private drivers: number[] = [];
  private dHead = 0;
  private waiting = new Set<number>(); // riders still waiting for a match

  addRider(riderId: number): void {
    this.riders.push(riderId);
    this.waiting.add(riderId);
  }

  addDriver(driverId: number): void {
    this.drivers.push(driverId);
  }

  matchDriverWithRider(): number[] {
    while (this.rHead < this.riders.length && !this.waiting.has(this.riders[this.rHead])) this.rHead++;
    if (this.rHead === this.riders.length || this.dHead === this.drivers.length) return [-1, -1];
    const rider = this.riders[this.rHead++];
    this.waiting.delete(rider);
    return [this.drivers[this.dHead++], rider];
  }

  cancelRider(riderId: number): void {
    this.waiting.delete(riderId);
  }
}
