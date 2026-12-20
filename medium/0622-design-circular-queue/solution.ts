// Fixed-size ring buffer: a head index and a count; the tail is (head + count - 1) mod k.
export class MyCircularQueue {
  private buf: number[];
  private head = 0; // index of the front element
  private count = 0;

  constructor(k: number) {
    this.buf = new Array<number>(k).fill(0);
  }

  enQueue(value: number): boolean {
    if (this.count === this.buf.length) return false;
    this.buf[(this.head + this.count) % this.buf.length] = value;
    this.count++;
    return true;
  }

  deQueue(): boolean {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.buf.length;
    this.count--;
    return true;
  }

  Front(): number {
    return this.count === 0 ? -1 : this.buf[this.head];
  }

  Rear(): number {
    if (this.count === 0) return -1;
    return this.buf[(this.head + this.count - 1) % this.buf.length];
  }

  isEmpty(): boolean {
    return this.count === 0;
  }

  isFull(): boolean {
    return this.count === this.buf.length;
  }
}
