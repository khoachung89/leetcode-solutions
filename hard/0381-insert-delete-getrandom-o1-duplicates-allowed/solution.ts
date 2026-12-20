export class RandomizedCollection {
  private vals: number[] = []; // every copy of every element, in no particular order
  private pos = new Map<number, Set<number>>(); // value -> the indexes in vals that hold it

  insert(val: number): boolean {
    let idxs = this.pos.get(val);
    const isNew = idxs === undefined;
    if (idxs === undefined) {
      idxs = new Set<number>();
      this.pos.set(val, idxs);
    }
    idxs.add(this.vals.length);
    this.vals.push(val);
    return isNew;
  }

  remove(val: number): boolean {
    const idxs = this.pos.get(val);
    if (idxs === undefined) return false;
    const i = idxs.values().next().value as number; // any copy will do
    idxs.delete(i);
    const lastI = this.vals.length - 1;
    const last = this.vals[lastI];
    // Move the last element into slot i, then drop the last slot (both no-ops if i == lastI).
    this.vals[i] = last;
    const lastIdxs = this.pos.get(last) as Set<number>;
    lastIdxs.add(i);
    lastIdxs.delete(lastI);
    this.vals.pop();
    if (idxs.size === 0) this.pos.delete(val);
    return true;
  }

  getRandom(): number {
    // Each copy is one slot, so a value is picked with probability proportional to its count.
    return this.vals[Math.floor(Math.random() * this.vals.length)];
  }
}
