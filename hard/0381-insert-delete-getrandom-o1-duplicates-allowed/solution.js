class RandomizedCollection {
  constructor() {
    this.vals = []; // every copy of every element, in no particular order
    this.pos = new Map(); // value -> Set of the indexes in vals that hold it
  }

  /**
   * @param {number} val
   * @return {boolean}
   */
  insert(val) {
    let idxs = this.pos.get(val);
    const isNew = !idxs;
    if (isNew) this.pos.set(val, (idxs = new Set()));
    idxs.add(this.vals.length);
    this.vals.push(val);
    return isNew;
  }

  /**
   * @param {number} val
   * @return {boolean}
   */
  remove(val) {
    const idxs = this.pos.get(val);
    if (!idxs) return false;
    const i = idxs.values().next().value; // any copy will do
    idxs.delete(i);
    const lastI = this.vals.length - 1;
    const last = this.vals[lastI];
    // Move the last element into slot i, then drop the last slot (both no-ops if i == lastI).
    this.vals[i] = last;
    const lastIdxs = this.pos.get(last);
    lastIdxs.add(i);
    lastIdxs.delete(lastI);
    this.vals.pop();
    if (idxs.size === 0) this.pos.delete(val);
    return true;
  }

  /** @return {number} */
  getRandom() {
    // Each copy is one slot, so a value is picked with probability proportional to its count.
    return this.vals[Math.floor(Math.random() * this.vals.length)];
  }
}

module.exports = { RandomizedCollection };
