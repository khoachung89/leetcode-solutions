export class MinStack {
  // Each entry stores the value and the minimum of the stack up to and including it.
  private items: Array<[number, number]> = [];

  push(val: number): void {
    const n = this.items.length;
    const currentMin = n ? Math.min(val, this.items[n - 1][1]) : val;
    this.items.push([val, currentMin]);
  }

  pop(): void {
    this.items.pop();
  }

  top(): number {
    return this.items[this.items.length - 1][0];
  }

  getMin(): number {
    return this.items[this.items.length - 1][1];
  }
}
