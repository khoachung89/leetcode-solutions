// Binary heap ordered by `before(a, b)`: true when a must come out before b.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
  }
  peek() {
    return this.a[0];
  }
  push(x) {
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
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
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

// higher rating first; on a tie the lexicographically smaller name
const better = (x, y) => (x[0] !== y[0] ? x[0] > y[0] : x[1] < y[1]);

class FoodRatings {
  constructor(foods, cuisines, ratings) {
    this.rating = new Map(); // food -> current rating
    this.cuisine = new Map(); // food -> its cuisine
    this.heaps = new Map(); // cuisine -> heap of [rating, food], may hold stale entries
    for (let i = 0; i < foods.length; i++) {
      this.rating.set(foods[i], ratings[i]);
      this.cuisine.set(foods[i], cuisines[i]);
      if (!this.heaps.has(cuisines[i])) this.heaps.set(cuisines[i], new Heap(better));
      this.heaps.get(cuisines[i]).push([ratings[i], foods[i]]);
    }
  }

  changeRating(food, newRating) {
    this.rating.set(food, newRating);
    this.heaps.get(this.cuisine.get(food)).push([newRating, food]); // old entry goes stale
  }

  highestRated(cuisine) {
    const heap = this.heaps.get(cuisine);
    while (heap.peek()[0] !== this.rating.get(heap.peek()[1])) heap.pop(); // an outdated rating
    return heap.peek()[1];
  }
}

module.exports = { FoodRatings };
