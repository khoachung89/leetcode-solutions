export class CustomStack {
  private items: number[] = [];
  // inc[i] is a pending addition for items[0..i], handed down on pop.
  private inc: number[] = [];

  constructor(private maxSize: number) {}

  push(x: number): void {
    if (this.items.length < this.maxSize) {
      this.items.push(x);
      this.inc.push(0);
    }
  }

  pop(): number {
    if (this.items.length === 0) return -1;
    const add = this.inc.pop()!;
    if (this.inc.length) this.inc[this.inc.length - 1] += add;
    return this.items.pop()! + add;
  }

  increment(k: number, val: number): void {
    const i = Math.min(k, this.items.length) - 1;
    if (i >= 0) this.inc[i] += val;
  }
}
