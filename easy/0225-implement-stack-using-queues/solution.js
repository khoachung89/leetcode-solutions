class MyStack {
  constructor() {
    // One queue (push at the back, shift from the front) whose front is always the top of the stack.
    this.q = [];
  }

  /**
   * @param {number} x
   * @return {void}
   */
  push(x) {
    this.q.push(x);
    // Rotate the older items behind x so x comes out first.
    for (let i = 0; i < this.q.length - 1; i++) this.q.push(this.q.shift());
  }

  /** @return {number} */
  pop() {
    return this.q.shift();
  }

  /** @return {number} */
  top() {
    return this.q[0];
  }

  /** @return {boolean} */
  empty() {
    return this.q.length === 0;
  }
}

module.exports = { MyStack };
