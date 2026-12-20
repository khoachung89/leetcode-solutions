class CustomStack {
  /**
   * @param {number} maxSize
   */
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.items = [];
    // inc[i] is a pending addition for items[0..i], handed down on pop.
    this.inc = [];
  }

  /**
   * @param {number} x
   * @return {void}
   */
  push(x) {
    if (this.items.length < this.maxSize) {
      this.items.push(x);
      this.inc.push(0);
    }
  }

  /**
   * @return {number}
   */
  pop() {
    if (this.items.length === 0) return -1;
    const add = this.inc.pop();
    if (this.inc.length) this.inc[this.inc.length - 1] += add;
    return this.items.pop() + add;
  }

  /**
   * @param {number} k
   * @param {number} val
   * @return {void}
   */
  increment(k, val) {
    const i = Math.min(k, this.items.length) - 1;
    if (i >= 0) this.inc[i] += val;
  }
}

module.exports = { CustomStack };
