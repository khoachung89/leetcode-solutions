export class ProductOfNumbers {
  // Prefix products of the numbers added since the most recent zero; [0] = 1 is a sentinel.
  private prefix: number[] = [1];

  constructor() {}

  add(num: number): void {
    if (num === 0) this.prefix = [1];
    else this.prefix.push(this.prefix[this.prefix.length - 1] * num);
  }

  getProduct(k: number): number {
    const len = this.prefix.length;
    if (k >= len) return 0; // the window reaches back past a zero
    return this.prefix[len - 1] / this.prefix[len - 1 - k];
  }
}
