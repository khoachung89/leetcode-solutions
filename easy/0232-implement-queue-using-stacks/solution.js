class MyQueue {
  constructor() {
    this.inbox = []; // new items are pushed here
    this.outbox = []; // items waiting to leave, oldest on top
  }

  /**
   * @param {number} x
   * @return {void}
   */
  push(x) {
    this.inbox.push(x);
  }

  shift() {
    // Only refill when the outbox is empty, so every item is moved at most once.
    if (this.outbox.length === 0) {
      while (this.inbox.length) this.outbox.push(this.inbox.pop());
    }
  }

  /** @return {number} */
  pop() {
    this.shift();
    return this.outbox.pop();
  }

  /** @return {number} */
  peek() {
    this.shift();
    return this.outbox[this.outbox.length - 1];
  }

  /** @return {boolean} */
  empty() {
    return this.inbox.length === 0 && this.outbox.length === 0;
  }
}

module.exports = { MyQueue };
