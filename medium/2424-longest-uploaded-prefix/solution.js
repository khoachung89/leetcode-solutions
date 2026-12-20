class LUPrefix {
  /** @param {number} n */
  constructor(n) {
    this.uploaded = new Uint8Array(n + 2); // index 0 unused, n + 1 is a sentinel
    this.prefix = 0;
  }

  /** @param {number} video @return {void} */
  upload(video) {
    this.uploaded[video] = 1;
    while (this.uploaded[this.prefix + 1]) this.prefix++;
  }

  /** @return {number} */
  longest() {
    return this.prefix;
  }
}

module.exports = { LUPrefix };
