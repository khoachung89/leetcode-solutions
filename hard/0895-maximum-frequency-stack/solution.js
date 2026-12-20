class FreqStack {
  constructor() {
    this.freq = new Map(); // value -> how many copies are in the stack
    this.group = []; // group[f] = stack of values pushed when their count became f
    this.maxFreq = 0;
  }

  /**
   * @param {number} val
   * @return {void}
   */
  push(val) {
    const f = (this.freq.get(val) || 0) + 1;
    this.freq.set(val, f);
    if (f > this.maxFreq) {
      this.maxFreq = f;
      this.group[f] = [];
    }
    this.group[f].push(val);
  }

  /**
   * @return {number}
   */
  pop() {
    const top = this.group[this.maxFreq];
    const val = top.pop(); // most recent among the most frequent
    this.freq.set(val, this.freq.get(val) - 1);
    if (top.length === 0) this.maxFreq--;
    return val;
  }
}

module.exports = { FreqStack };
