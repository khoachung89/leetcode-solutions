// Binary min-heap of arrays compared lexicographically.
class MinHeap {
  private a: number[][] = [];

  private static less(x: number[], y: number[]): boolean {
    for (let i = 0; i < x.length; i++) {
      if (x[i] !== y[i]) return x[i] < y[i];
    }
    return false;
  }

  get size(): number {
    return this.a.length;
  }

  push(v: number[]): void {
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

  pop(): number[] {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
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

const keyOf = (shop: number, movie: number): number => shop * 10001 + movie;

// Min-heaps with lazy deletion: each copy sits at most once in its movie's heap
// of unrented copies and at most once in the rented heap; a copy whose state
// changed is thrown away only when it reaches the top.
export class MovieRentingSystem {
  private price = new Map<number, number>();
  private unrented = new Map<number, MinHeap>(); // movie -> heap of [price, shop]
  private rentedHeap = new MinHeap(); // [price, shop, movie]
  private rented = new Set<number>();
  private inUnrented = new Set<number>();
  private inRented = new Set<number>();

  constructor(n: number, entries: number[][]) {
    for (const [shop, movie, p] of entries) {
      const key = keyOf(shop, movie);
      this.price.set(key, p);
      if (!this.unrented.has(movie)) this.unrented.set(movie, new MinHeap());
      this.unrented.get(movie)!.push([p, shop]);
      this.inUnrented.add(key);
    }
  }

  search(movie: number): number[] {
    const heap = this.unrented.get(movie);
    if (!heap) return [];
    const taken: number[][] = [];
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

  rent(shop: number, movie: number): void {
    const key = keyOf(shop, movie);
    this.rented.add(key);
    if (!this.inRented.has(key)) {
      this.rentedHeap.push([this.price.get(key)!, shop, movie]);
      this.inRented.add(key);
    }
  }

  drop(shop: number, movie: number): void {
    const key = keyOf(shop, movie);
    this.rented.delete(key);
    if (!this.inUnrented.has(key)) {
      this.unrented.get(movie)!.push([this.price.get(key)!, shop]);
      this.inUnrented.add(key);
    }
  }

  report(): number[][] {
    const heap = this.rentedHeap;
    const taken: number[][] = [];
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
