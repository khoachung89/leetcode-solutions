export class Solution {
  private n: number;
  private total: number;
  private left = 0;
  private moved = new Map<number, number>();

  constructor(m: number, n: number) {
    this.n = n;
    this.total = m * n;
    this.reset();
  }

  flip(): number[] {
    // Cells are numbered 0 .. m*n-1. Think of an array a[] of the free cells whose first `left`
    // entries are the candidates; a[k] is k unless moved, and only moved entries are stored.
    const k = Math.floor(Math.random() * this.left);
    this.left--;
    const cell = this.moved.has(k) ? this.moved.get(k)! : k;
    // Fisher-Yates step: the last candidate takes slot k, so the chosen cell drops out.
    this.moved.set(k, this.moved.has(this.left) ? this.moved.get(this.left)! : this.left);
    this.moved.delete(this.left); // slot `left` is no longer a candidate
    return [Math.floor(cell / this.n), cell % this.n];
  }

  reset(): void {
    this.left = this.total;
    this.moved = new Map<number, number>();
  }
}
