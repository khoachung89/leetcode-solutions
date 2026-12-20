const SIZE = 1009; // a prime number of buckets spreads keys evenly

export class MyHashSet {
  private buckets: number[][] = Array.from({ length: SIZE }, () => []);

  private bucket(key: number): number[] {
    return this.buckets[key % SIZE];
  }

  add(key: number): void {
    const b = this.bucket(key);
    if (!b.includes(key)) b.push(key);
  }

  remove(key: number): void {
    const b = this.bucket(key);
    const i = b.indexOf(key);
    if (i >= 0) {
      b[i] = b[b.length - 1]; // order inside a bucket does not matter: swap with the last and pop
      b.pop();
    }
  }

  contains(key: number): boolean {
    return this.bucket(key).includes(key);
  }
}
