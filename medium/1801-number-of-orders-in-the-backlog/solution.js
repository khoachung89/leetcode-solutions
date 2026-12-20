// A small binary heap of [price, amount] pairs; `before(a, b)` is true when a must come out first.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
  }
  get size() {
    return this.a.length;
  }
  peek() {
    return this.a[0];
  }
  push(x) {
    const a = this.a;
    a.push(x);
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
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
        if (l < a.length && this.before(a[l], a[m])) m = l;
        if (r < a.length && this.before(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

/**
 * @param {number[][]} orders
 * @return {number}
 */
function getNumberOfBacklogOrders(orders) {
  const MOD = 1_000_000_007;
  const buys = new Heap((x, y) => x[0] > y[0]); // highest price first
  const sells = new Heap((x, y) => x[0] < y[0]); // lowest price first
  for (const [price, amt, kind] of orders) {
    let amount = amt;
    if (kind === 0) {
      // A buy eats the cheapest sells priced at most `price`.
      while (amount > 0 && sells.size > 0 && sells.peek()[0] <= price) {
        const top = sells.peek();
        const take = Math.min(amount, top[1]);
        amount -= take;
        top[1] -= take;
        if (top[1] === 0) sells.pop();
      }
      if (amount > 0) buys.push([price, amount]);
    } else {
      // A sell eats the most generous buys priced at least `price`.
      while (amount > 0 && buys.size > 0 && buys.peek()[0] >= price) {
        const top = buys.peek();
        const take = Math.min(amount, top[1]);
        amount -= take;
        top[1] -= take;
        if (top[1] === 0) buys.pop();
      }
      if (amount > 0) sells.push([price, amount]);
    }
  }
  // At most 1e5 orders of 1e9 each: the sum stays below 2^53, so no precision is lost.
  let total = 0;
  for (const [, a] of buys.a) total += a;
  for (const [, a] of sells.a) total += a;
  return total % MOD;
}

module.exports = { getNumberOfBacklogOrders };
