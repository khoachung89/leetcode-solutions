class Allocator {
  /**
   * @param {number} n
   */
  constructor(n) {
    // mem[i] = id of the block that owns unit i, 0 when free
    this.mem = new Array(n).fill(0);
  }

  /**
   * @param {number} size
   * @param {number} mID
   * @return {number}
   */
  allocate(size, mID) {
    let run = 0;
    for (let i = 0; i < this.mem.length; i++) {
      run = this.mem[i] === 0 ? run + 1 : 0;
      if (run === size) {
        const start = i - size + 1;
        for (let j = start; j <= i; j++) this.mem[j] = mID;
        return start;
      }
    }
    return -1;
  }

  /**
   * @param {number} mID
   * @return {number}
   */
  freeMemory(mID) {
    let freed = 0;
    for (let i = 0; i < this.mem.length; i++) {
      if (this.mem[i] === mID) {
        this.mem[i] = 0;
        freed++;
      }
    }
    return freed;
  }
}

module.exports = { Allocator };
