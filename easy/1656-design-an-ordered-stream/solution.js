class OrderedStream {
  /**
   * @param {number} n
   */
  constructor(n) {
    this.slots = new Array(n + 1).fill(null); // 1-based; slots[0] unused
    this.ptr = 1;
  }

  /**
   * @param {number} idKey
   * @param {string} value
   * @return {string[]}
   */
  insert(idKey, value) {
    this.slots[idKey] = value;
    const chunk = [];
    while (this.ptr < this.slots.length && this.slots[this.ptr] !== null) {
      chunk.push(this.slots[this.ptr]);
      this.ptr++;
    }
    return chunk;
  }
}

module.exports = { OrderedStream };
