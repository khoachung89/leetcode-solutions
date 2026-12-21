export class BusBooking {
  // cost[row * 4 + seat] = cost paid when the seat was booked, 0 if free
  private cost: Int8Array;
  private total = 0;
  private booked = 0;

  constructor(n: number) {
    this.cost = new Int8Array((n + 1) * 4);
  }

  toggle(seat: string): void {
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

  getTotalTime(): number {
    return this.total;
  }

  getMinTime(): number {
    // book every window seat before its middle neighbour: each seat costs 1
    return this.booked;
  }
}
