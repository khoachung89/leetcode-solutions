// Fixed-size ring buffer: a head index and a count; the tail is (head + count - 1) mod k.
class MyCircularQueue {
  constructor(k) {
    this.buf = new Array(k).fill(0);
    this.head = 0; // index of the front element
    this.count = 0;
  }

  enQueue(value) {
    if (this.count === this.buf.length) return false;
    this.buf[(this.head + this.count) % this.buf.length] = value;
    this.count++;
    return true;
  }

  deQueue() {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.buf.length;
    this.count--;
    return true;
  }

  Front() {
    return this.count === 0 ? -1 : this.buf[this.head];
  }

  Rear() {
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

module.exports = { MyCircularQueue };
