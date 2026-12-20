class BookMyShow {
  constructor(n, m) {
    this.n = n;
    this.m = m;
    this.free = new Array(n).fill(m); // free seats per row
    this.mx = new Array(4 * n).fill(0); // segment tree: max free seats in a range of rows
    this.sm = new Array(4 * n).fill(0); // segment tree: total free seats in a range of rows
    this.first = 0; // every row before this one is full
    this.build(1, 0, n - 1);
  }

  build(node, lo, hi) {
    if (lo === hi) {
      this.mx[node] = this.sm[node] = this.m;
      return;
    }
    const mid = (lo + hi) >> 1;
    this.build(2 * node, lo, mid);
    this.build(2 * node + 1, mid + 1, hi);
    this.pull(node);
  }

  pull(node) {
    this.mx[node] = Math.max(this.mx[2 * node], this.mx[2 * node + 1]);
    this.sm[node] = this.sm[2 * node] + this.sm[2 * node + 1];
  }

  setRow(node, lo, hi, row, value) {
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
  firstFit(node, lo, hi, k, maxRow) {
    if (lo > maxRow || this.mx[node] < k) return -1;
    if (lo === hi) return lo;
    const mid = (lo + hi) >> 1;
    const r = this.firstFit(2 * node, lo, mid, k, maxRow);
    return r !== -1 ? r : this.firstFit(2 * node + 1, mid + 1, hi, k, maxRow);
  }

  // total free seats in rows 0..maxRow (at most 5e13, exact in a double)
  sumUpTo(node, lo, hi, maxRow) {
    if (lo > maxRow) return 0;
    if (hi <= maxRow) return this.sm[node];
    const mid = (lo + hi) >> 1;
    return this.sumUpTo(2 * node, lo, mid, maxRow) + this.sumUpTo(2 * node + 1, mid + 1, hi, maxRow);
  }

  gather(k, maxRow) {
    const row = this.firstFit(1, 0, this.n - 1, k, maxRow);
    if (row === -1) return [];
    const seat = this.m - this.free[row]; // seats are filled from the left
    this.free[row] -= k;
    this.setRow(1, 0, this.n - 1, row, this.free[row]);
    return [row, seat];
  }

  scatter(k, maxRow) {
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

module.exports = { BookMyShow };
