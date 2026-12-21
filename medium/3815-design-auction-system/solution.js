// Max-heap of [amount, userId]: higher amount first, then higher userId.
class BidHeap {
  constructor() {
    this.a = [];
  }
  static better(x, y) {
    return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1];
  }
  get size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(v) {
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
  pop() {
    const a = this.a;
    const last = a.pop();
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

class AuctionSystem {
  constructor() {
    this.bids = new Map(); // "user,item" -> amount
    this.heaps = new Map(); // item -> BidHeap (may hold stale entries)
  }

  addBid(userId, itemId, bidAmount) {
    this.bids.set(userId + "," + itemId, bidAmount);
    if (!this.heaps.has(itemId)) this.heaps.set(itemId, new BidHeap());
    this.heaps.get(itemId).push([bidAmount, userId]);
  }

  updateBid(userId, itemId, newAmount) {
    this.addBid(userId, itemId, newAmount);
  }

  removeBid(userId, itemId) {
    this.bids.delete(userId + "," + itemId);
  }

  getHighestBidder(itemId) {
    const heap = this.heaps.get(itemId);
    while (heap && heap.size > 0) {
      const [amount, user] = heap.top();
      if (this.bids.get(user + "," + itemId) === amount) return user;
      heap.pop();
    }
    return -1;
  }
}

module.exports = { AuctionSystem };
