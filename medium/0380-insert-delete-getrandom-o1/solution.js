class RandomizedSet {
  constructor() {
    this.vals = []; // the elements, in no particular order
    this.pos = new Map(); // value -> its index in vals
  }

  /**
   * @param {number} val
   * @return {boolean}
   */
  insert(val) {
    if (this.pos.has(val)) return false;
    this.pos.set(val, this.vals.length);
    this.vals.push(val);
    return true;
  }

  /**
   * @param {number} val
   * @return {boolean}
   */
  remove(val) {
    if (!this.pos.has(val)) return false;
    const i = this.pos.get(val);
    this.pos.delete(val);
    const last = this.vals.pop(); // removing from the end is O(1) ...
    if (i < this.vals.length) {
      // ... so move the last element into the hole
      this.vals[i] = last;
      this.pos.set(last, i);
    }
    return true;
  }

  /** @return {number} */
  getRandom() {
    return this.vals[Math.floor(Math.random() * this.vals.length)];
  }
}

module.exports = { RandomizedSet };
