// Max-heap of [amount, userId]: higher amount first, then higher userId.
class BidHeap {
  private a: [number, number][] = [];
  private static better(x: [number, number], y: [number, number]): boolean {
    return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1];
  }
  get size(): number {
    return this.a.length;
  }
  top(): [number, number] {
    return this.a[0];
  }
  push(v: [number, number]): void {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!BidHeap.better(a[i], a[p])) break;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): void {
    const a = this.a;
    const last = a.pop()!;
    if (a.length === 0) return;
    a[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let m = i;
      if (l < a.length && BidHeap.better(a[l], a[m])) m = l;
      if (r < a.length && BidHeap.better(a[r], a[m])) m = r;
      if (m === i) break;
      [a[i], a[m]] = [a[m], a[i]];
      i = m;
    }
  }
}

export class AuctionSystem {
  private bids = new Map<string, number>(); // "user,item" -> amount
  private heaps = new Map<number, BidHeap>(); // item -> heap (may hold stale entries)

  addBid(userId: number, itemId: number, bidAmount: number): void {
    this.bids.set(userId + "," + itemId, bidAmount);
    let heap = this.heaps.get(itemId);
    if (!heap) {
      heap = new BidHeap();
      this.heaps.set(itemId, heap);
    }
    heap.push([bidAmount, userId]);
  }

  updateBid(userId: number, itemId: number, newAmount: number): void {
    this.addBid(userId, itemId, newAmount);
  }

  removeBid(userId: number, itemId: number): void {
    this.bids.delete(userId + "," + itemId);
  }

  getHighestBidder(itemId: number): number {
    const heap = this.heaps.get(itemId);
    while (heap && heap.size > 0) {
      const [amount, user] = heap.top();
      if (this.bids.get(user + "," + itemId) === amount) return user;
      heap.pop();
    }
    return -1;
  }
}
