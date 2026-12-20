class Bitset {
  /** @param {number} size */
  constructor(size) {
    this.bits = new Uint8Array(size); // stored bits; the real bit is bits[i] ^ flipped
    this.flipped = 0;
    this.ones = 0; // number of real ones
  }

  fix(idx) {
    if ((this.bits[idx] ^ this.flipped) === 0) {
      this.bits[idx] ^= 1;
      this.ones++;
    }
  }

  unfix(idx) {
    if ((this.bits[idx] ^ this.flipped) === 1) {
      this.bits[idx] ^= 1;
      this.ones--;
    }
  }

  flip() {
    this.flipped ^= 1;
    this.ones = this.bits.length - this.ones;
  }

  all() {
    return this.ones === this.bits.length;
  }

  one() {
    return this.ones > 0;
  }

  count() {
    return this.ones;
  }

  toString() {
    let s = "";
    for (const b of this.bits) s += b ^ this.flipped ? "1" : "0";
    return s;
  }
}

module.exports = { Bitset };
