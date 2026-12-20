export class StockSpanner {
  private prices: number[] = []; // strictly decreasing from bottom to top
  private spans: number[] = [];

  next(price: number): number {
    let span = 1;
    while (this.prices.length && this.prices[this.prices.length - 1] <= price) {
      this.prices.pop();
      span += this.spans.pop()!; // absorb the days that price covered
    }
    this.prices.push(price);
    this.spans.push(span);
    return span;
  }
}
