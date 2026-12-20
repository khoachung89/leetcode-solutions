// A small binary min-heap of numbers.
class MinHeap {
  private a: number[] = [];
  get size(): number {
    return this.a.length;
  }
  push(x: number): void {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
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

export class SeatManager {
  // Seats >= nextSeat have never been handed out; freed holds returned seats,
  // all of them smaller than nextSeat.
  private nextSeat = 1;
  private freed = new MinHeap();

  constructor(n: number) {}

  reserve(): number {
    if (this.freed.size > 0) return this.freed.pop();
    return this.nextSeat++;
  }

  unreserve(seatNumber: number): void {
    this.freed.push(seatNumber);
  }
}
