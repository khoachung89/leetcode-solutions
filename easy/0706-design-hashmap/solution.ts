const SIZE = 1009; // a prime number of buckets spreads keys evenly

export class MyHashMap {
  // each bucket is a list of [key, value] pairs
  private buckets: Array<Array<[number, number]>> = Array.from({ length: SIZE }, () => []);

  put(key: number, value: number): void {
    const b = this.buckets[key % SIZE];
    for (const pair of b) {
      if (pair[0] === key) {
        pair[1] = value; // existing key: overwrite
        return;
      }
    }
    b.push([key, value]);
  }

  get(key: number): number {
    for (const [k, v] of this.buckets[key % SIZE]) if (k === key) return v;
    return -1;
  }

  remove(key: number): void {
    const b = this.buckets[key % SIZE];
    for (let i = 0; i < b.length; i++) {
      if (b[i][0] === key) {
        b[i] = b[b.length - 1]; // order inside a bucket does not matter
        b.pop();
        return;
      }
    }
  }
}
