// Ring buffer with a head index and a count; both ends move with wrap-around.
class MyCircularDeque {
  constructor(k) {
    this.buf = new Array(k).fill(0);
    this.head = 0; // index of the front element
    this.count = 0;
  }

  insertFront(value) {
    if (this.count === this.buf.length) return false;
    this.head = (this.head - 1 + this.buf.length) % this.buf.length;
    this.buf[this.head] = value;
    this.count++;
    return true;
  }

  insertLast(value) {
    if (this.count === this.buf.length) return false;
    this.buf[(this.head + this.count) % this.buf.length] = value;
    this.count++;
    return true;
  }

  deleteFront() {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.buf.length;
    this.count--;
    return true;
  }

  deleteLast() {
    if (this.count === 0) return false;
    this.count--;
    return true;
  }

  getFront() {
    return this.count === 0 ? -1 : this.buf[this.head];
  }

  getRear() {
    if (this.count === 0) return -1;
    return this.buf[(this.head + this.count - 1) % this.buf.length];
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.buf.length;
  }
}

module.exports = { MyCircularDeque };
