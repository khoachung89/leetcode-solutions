class MinStack {
  constructor() {
    // Each entry stores the value and the minimum of the stack up to and including it.
    this.items = [];
  }

  /**
   * @param {number} val
   * @return {void}
   */
  push(val) {
    const n = this.items.length;
    const currentMin = n ? Math.min(val, this.items[n - 1][1]) : val;
    this.items.push([val, currentMin]);
  }

  /** @return {void} */
  pop() {
    this.items.pop();
  }

  /** @return {number} */
  top() {
    return this.items[this.items.length - 1][0];
  }

  /** @return {number} */
  getMin() {
    return this.items[this.items.length - 1][1];
  }
}

module.exports = { MinStack };
