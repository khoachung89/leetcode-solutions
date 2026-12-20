// Binary min-heap of arrays compared lexicographically.
class MinHeap {
  constructor() {
    this.a = [];
  }
  static less(x, y) {
    for (let i = 0; i < x.length; i++) {
      if (x[i] !== y[i]) return x[i] < y[i];
    }
    return false;
  }
  get size() {
    return this.a.length;
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!MinHeap.less(a[i], a[p])) break;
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
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && MinHeap.less(a[l], a[m])) m = l;
        if (r < a.length && MinHeap.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
        i = m;
      }
    }
    return top;
  }
}

const keyOf = (shop, movie) => shop * 10001 + movie;

// Min-heaps with lazy deletion: each copy sits at most once in its movie's heap
// of unrented copies and at most once in the rented heap; a copy whose state
// changed is thrown away only when it reaches the top.
class MovieRentingSystem {
  /**
   * @param {number} n
   * @param {number[][]} entries
   */
  constructor(n, entries) {
    this.price = new Map();
    this.unrented = new Map(); // movie -> heap of [price, shop]
    this.rentedHeap = new MinHeap(); // [price, shop, movie]
    this.rented = new Set();
    this.inUnrented = new Set();
    this.inRented = new Set();
    for (const [shop, movie, p] of entries) {
      const key = keyOf(shop, movie);
      this.price.set(key, p);
      if (!this.unrented.has(movie)) this.unrented.set(movie, new MinHeap());
      this.unrented.get(movie).push([p, shop]);
      this.inUnrented.add(key);
    }
  }

  /** @param {number} movie @return {number[]} */
  search(movie) {
    const heap = this.unrented.get(movie);
    if (!heap) return [];
    const taken = [];
    while (heap.size && taken.length < 5) {
      const item = heap.pop();
      const key = keyOf(item[1], movie);
      if (this.rented.has(key)) {
        this.inUnrented.delete(key); // stale
        continue;
      }
      taken.push(item);
    }
    for (const item of taken) heap.push(item);
    return taken.map((item) => item[1]);
  }

  /** @param {number} shop @param {number} movie @return {void} */
  rent(shop, movie) {
    const key = keyOf(shop, movie);
    this.rented.add(key);
    if (!this.inRented.has(key)) {
      this.rentedHeap.push([this.price.get(key), shop, movie]);
      this.inRented.add(key);
    }
  }

  /** @param {number} shop @param {number} movie @return {void} */
  drop(shop, movie) {
    const key = keyOf(shop, movie);
    this.rented.delete(key);
    if (!this.inUnrented.has(key)) {
      this.unrented.get(movie).push([this.price.get(key), shop]);
      this.inUnrented.add(key);
    }
  }

  /** @return {number[][]} */
  report() {
    const heap = this.rentedHeap;
    const taken = [];
    while (heap.size && taken.length < 5) {
      const item = heap.pop();
      const key = keyOf(item[1], item[2]);
      if (!this.rented.has(key)) {
        this.inRented.delete(key); // stale
        continue;
      }
      taken.push(item);
    }
    for (const item of taken) heap.push(item);
    return taken.map((item) => [item[1], item[2]]);
  }
}

module.exports = { MovieRentingSystem };
