class ProductOfNumbers {
  constructor() {
    // Prefix products of the numbers added since the most recent zero; [0] = 1 is a sentinel.
    this.prefix = [1];
  }

  /**
   * @param {number} num
   * @return {void}
   */
  add(num) {
    if (num === 0) this.prefix = [1];
    else this.prefix.push(this.prefix[this.prefix.length - 1] * num);
  }

  /**
   * @param {number} k
   * @return {number}
   */
  getProduct(k) {
    const len = this.prefix.length;
    if (k >= len) return 0; // the window reaches back past a zero
    return this.prefix[len - 1] / this.prefix[len - 1 - k];
  }
}

module.exports = { ProductOfNumbers };
