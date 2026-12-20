export class BookMyShow {
  private free: number[]; // free seats per row
  private mx: number[]; // segment tree: max free seats in a range of rows
  private sm: number[]; // segment tree: total free seats in a range of rows
  private first = 0; // every row before this one is full

  constructor(private n: number, private m: number) {
    this.free = new Array<number>(n).fill(m);
    this.mx = new Array<number>(4 * n).fill(0);
    this.sm = new Array<number>(4 * n).fill(0);
    this.build(1, 0, n - 1);
  }

  private build(node: number, lo: number, hi: number): void {
    if (lo === hi) {
      this.mx[node] = this.sm[node] = this.m;
      return;
    }
    const mid = (lo + hi) >> 1;
    this.build(2 * node, lo, mid);
    this.build(2 * node + 1, mid + 1, hi);
    this.pull(node);
  }

  private pull(node: number): void {
    this.mx[node] = Math.max(this.mx[2 * node], this.mx[2 * node + 1]);
    this.sm[node] = this.sm[2 * node] + this.sm[2 * node + 1];
  }

  private setRow(node: number, lo: number, hi: number, row: number, value: number): void {
    if (lo === hi) {
      this.mx[node] = this.sm[node] = value;
      return;
    }
    const mid = (lo + hi) >> 1;
    if (row <= mid) this.setRow(2 * node, lo, mid, row, value);
    else this.setRow(2 * node + 1, mid + 1, hi, row, value);
    this.pull(node);
  }

  // leftmost row <= maxRow with at least k free seats, or -1
  private firstFit(node: number, lo: number, hi: number, k: number, maxRow: number): number {
    if (lo > maxRow || this.mx[node] < k) return -1;
    if (lo === hi) return lo;
    const mid = (lo + hi) >> 1;
    const r = this.firstFit(2 * node, lo, mid, k, maxRow);
    return r !== -1 ? r : this.firstFit(2 * node + 1, mid + 1, hi, k, maxRow);
  }

  // total free seats in rows 0..maxRow (at most 5e13, exact in a double)
  private sumUpTo(node: number, lo: number, hi: number, maxRow: number): number {
    if (lo > maxRow) return 0;
    if (hi <= maxRow) return this.sm[node];
    const mid = (lo + hi) >> 1;
    return this.sumUpTo(2 * node, lo, mid, maxRow) + this.sumUpTo(2 * node + 1, mid + 1, hi, maxRow);
  }

  gather(k: number, maxRow: number): number[] {
    const row = this.firstFit(1, 0, this.n - 1, k, maxRow);
    if (row === -1) return [];
    const seat = this.m - this.free[row]; // seats are filled from the left
    this.free[row] -= k;
    this.setRow(1, 0, this.n - 1, row, this.free[row]);
    return [row, seat];
  }

  scatter(k: number, maxRow: number): boolean {
    if (this.sumUpTo(1, 0, this.n - 1, maxRow) < k) return false;
    while (k > 0) { // fill the lowest rows first; each row becomes full at most once
      const take = Math.min(k, this.free[this.first]);
      this.free[this.first] -= take;
      this.setRow(1, 0, this.n - 1, this.first, this.free[this.first]);
      k -= take;
      if (this.free[this.first] === 0) this.first++;
    }
    return true;
  }
}
