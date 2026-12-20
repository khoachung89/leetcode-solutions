// Binary heap ordered by `before(a, b)`: true when a must come out before b.
class Heap<T> {
  private a: T[] = [];
  constructor(private before: (x: T, y: T) => boolean) {}
  peek(): T {
    return this.a[0];
  }
  push(x: T): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): T {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && this.before(a[l], a[m])) m = l;
        if (r < a.length && this.before(a[r], a[m])) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

type Entry = [number, string]; // [rating, food]

// higher rating first; on a tie the lexicographically smaller name
const better = (x: Entry, y: Entry): boolean => (x[0] !== y[0] ? x[0] > y[0] : x[1] < y[1]);

export class FoodRatings {
  private rating = new Map<string, number>(); // food -> current rating
  private cuisine = new Map<string, string>(); // food -> its cuisine
  private heaps = new Map<string, Heap<Entry>>(); // cuisine -> heap of entries, may hold stale ones

  constructor(foods: string[], cuisines: string[], ratings: number[]) {
    for (let i = 0; i < foods.length; i++) {
      this.rating.set(foods[i], ratings[i]);
      this.cuisine.set(foods[i], cuisines[i]);
      if (!this.heaps.has(cuisines[i])) this.heaps.set(cuisines[i], new Heap<Entry>(better));
      this.heaps.get(cuisines[i])!.push([ratings[i], foods[i]]);
    }
  }

  changeRating(food: string, newRating: number): void {
    this.rating.set(food, newRating);
    this.heaps.get(this.cuisine.get(food)!)!.push([newRating, food]); // old entry goes stale
  }

  highestRated(cuisine: string): string {
    const heap = this.heaps.get(cuisine)!;
    while (heap.peek()[0] !== this.rating.get(heap.peek()[1])) heap.pop(); // an outdated rating
    return heap.peek()[1];
  }
}
