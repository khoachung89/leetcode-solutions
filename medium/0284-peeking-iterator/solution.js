/**
 * Iterator interface (tools/js/structures.js, as on LeetCode):
 *   hasNext(): boolean, next(): number
 */
class PeekingIterator {
  /**
   * @param {Iterator} iterator
   */
  constructor(iterator) {
    // Always read one item ahead and keep it in a buffer.
    this.it = iterator;
    this.has = iterator.hasNext();
    this.buffer = this.has ? iterator.next() : null;
  }

  /** @return {number} */
  peek() {
    return this.buffer;
  }

  /** @return {number} */
  next() {
    const value = this.buffer;
    this.has = this.it.hasNext();
    this.buffer = this.has ? this.it.next() : null;
    return value;
  }

  /** @return {boolean} */
  hasNext() {
    return this.has;
  }
}

module.exports = { PeekingIterator };
