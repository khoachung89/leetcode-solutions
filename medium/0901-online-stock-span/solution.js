class StockSpanner {
  constructor() {
    this.prices = []; // strictly decreasing from bottom to top
    this.spans = [];
  }

  /**
   * @param {number} price
   * @return {number}
   */
  next(price) {
    let span = 1;
    while (this.prices.length && this.prices[this.prices.length - 1] <= price) {
      this.prices.pop();
      span += this.spans.pop(); // absorb the days that price covered
    }
    this.prices.push(price);
    this.spans.push(span);
    return span;
  }
}

module.exports = { StockSpanner };
