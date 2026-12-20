// A small binary min-heap of numbers.
class MinHeap {
  constructor() {
    this.a = [];
  }
  get size() {
    return this.a.length;
  }
  push(x) {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

class SeatManager {
  /**
   * @param {number} n
   */
  constructor(n) {
    // Seats >= nextSeat have never been handed out; freed holds returned seats,
    // all of them smaller than nextSeat.
    this.nextSeat = 1;
    this.freed = new MinHeap();
  }

  /**
   * @return {number}
   */
  reserve() {
    if (this.freed.size > 0) return this.freed.pop();
    return this.nextSeat++;
  }

  /**
   * @param {number} seatNumber
   * @return {void}
   */
  unreserve(seatNumber) {
    this.freed.push(seatNumber);
  }
}

module.exports = { SeatManager };
