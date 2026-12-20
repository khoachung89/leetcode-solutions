// A double-ended queue with O(1) operations at both ends: items live in a Map
// under consecutive integer keys head .. tail - 1.
class Deque {
  constructor() {
    this.data = new Map();
    this.head = 0;
    this.tail = 0;
  }
  get size() {
    return this.tail - this.head;
  }
  pushFront(v) {
    this.data.set(--this.head, v);
  }
  pushBack(v) {
    this.data.set(this.tail++, v);
  }
  popFront() {
    const v = this.data.get(this.head);
    this.data.delete(this.head++);
    return v;
  }
  popBack() {
    const v = this.data.get(--this.tail);
    this.data.delete(this.tail);
    return v;
  }
}

class FrontMiddleBackQueue {
  // left holds the first floor(n/2) items, right the remaining ceil(n/2).
  constructor() {
    this.left = new Deque();
    this.right = new Deque();
  }

  balance() {
    if (this.left.size > this.right.size) this.right.pushFront(this.left.popBack());
    else if (this.right.size > this.left.size + 1) this.left.pushBack(this.right.popFront());
  }

  /** @param {number} val @return {void} */
  pushFront(val) {
    this.left.pushFront(val);
    this.balance();
  }

  /** @param {number} val @return {void} */
  pushMiddle(val) {
    if (this.left.size === this.right.size) this.right.pushFront(val);
    else this.left.pushBack(val);
  }

  /** @param {number} val @return {void} */
  pushBack(val) {
    this.right.pushBack(val);
    this.balance();
  }

  /** @return {number} */
  popFront() {
    if (this.right.size === 0) return -1;
    const val = this.left.size > 0 ? this.left.popFront() : this.right.popFront();
    this.balance();
    return val;
  }

  /** @return {number} */
  popMiddle() {
    if (this.right.size === 0) return -1;
    if (this.left.size === this.right.size) return this.left.popBack();
    return this.right.popFront();
  }

  /** @return {number} */
  popBack() {
    if (this.right.size === 0) return -1;
    const val = this.right.popBack();
    this.balance();
    return val;
  }
}

module.exports = { FrontMiddleBackQueue };
