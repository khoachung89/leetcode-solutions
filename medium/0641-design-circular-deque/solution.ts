// Ring buffer with a head index and a count; both ends move with wrap-around.
export class MyCircularDeque {
  private buf: number[];
  private head = 0; // index of the front element
  private count = 0;

  constructor(k: number) {
    this.buf = new Array<number>(k).fill(0);
  }

  insertFront(value: number): boolean {
    if (this.count === this.buf.length) return false;
    this.head = (this.head - 1 + this.buf.length) % this.buf.length;
    this.buf[this.head] = value;
    this.count++;
    return true;
  }

  insertLast(value: number): boolean {
    if (this.count === this.buf.length) return false;
    this.buf[(this.head + this.count) % this.buf.length] = value;
    this.count++;
    return true;
  }

  deleteFront(): boolean {
    if (this.count === 0) return false;
    this.head = (this.head + 1) % this.buf.length;
    this.count--;
    return true;
  }

  deleteLast(): boolean {
    if (this.count === 0) return false;
    this.count--;
    return true;
  }

  getFront(): number {
    return this.count === 0 ? -1 : this.buf[this.head];
  }

  getRear(): number {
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
