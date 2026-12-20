class FrequencyTracker {
  constructor() {
    this.count = new Map(); // number -> how many times it is stored
    this.freq = new Map(); // frequency f -> how many numbers are stored exactly f times
  }

  move(number, delta) {
    const old = this.count.get(number) || 0;
    const now = old + delta;
    if (old) this.freq.set(old, this.freq.get(old) - 1);
    if (now) this.freq.set(now, (this.freq.get(now) || 0) + 1);
    this.count.set(number, now);
  }

  /** @param {number} number */
  add(number) {
    this.move(number, 1);
  }

  /** @param {number} number */
  deleteOne(number) {
    if ((this.count.get(number) || 0) > 0) this.move(number, -1);
  }

  /**
   * @param {number} frequency
   * @return {boolean}
   */
  hasFrequency(frequency) {
    return (this.freq.get(frequency) || 0) > 0;
  }
}

module.exports = { FrequencyTracker };
