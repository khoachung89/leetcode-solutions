import { Iterator } from "../../tools/ts/structures"; // LeetCode's interface: hasNext() and next()

export class PeekingIterator {
  private it: Iterator;
  private has: boolean;
  private buffer: number;

  constructor(iterator: Iterator) {
    // Always read one item ahead and keep it in a buffer.
    this.it = iterator;
    this.has = iterator.hasNext();
    this.buffer = this.has ? iterator.next() : 0;
  }

  peek(): number {
    return this.buffer;
  }

  next(): number {
    const value = this.buffer;
    this.has = this.it.hasNext();
    this.buffer = this.has ? this.it.next() : 0;
    return value;
  }

  hasNext(): boolean {
    return this.has;
  }
}
