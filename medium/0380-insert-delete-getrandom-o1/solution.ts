export class RandomizedSet {
  private vals: number[] = []; // the elements, in no particular order
  private pos = new Map<number, number>(); // value -> its index in vals

  insert(val: number): boolean {
    if (this.pos.has(val)) return false;
    this.pos.set(val, this.vals.length);
    this.vals.push(val);
    return true;
  }

  remove(val: number): boolean {
    const i = this.pos.get(val);
    if (i === undefined) return false;
    this.pos.delete(val);
    const last = this.vals.pop() as number; // removing from the end is O(1) ...
    if (i < this.vals.length) {
      // ... so move the last element into the hole
      this.vals[i] = last;
      this.pos.set(last, i);
    }
    return true;
  }

  getRandom(): number {
    return this.vals[Math.floor(Math.random() * this.vals.length)];
  }
}
